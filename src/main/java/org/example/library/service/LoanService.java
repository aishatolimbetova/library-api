package org.example.library.service;

import org.example.library.dto.LoanRequest;
import org.example.library.dto.LoanResponse;
import org.example.library.entity.Book;
import org.example.library.entity.Loan;
import org.example.library.entity.Reader;
import org.example.library.exception.ConflictException;
import org.example.library.exception.NotFoundException;
import org.example.library.repository.BookRepository;
import org.example.library.repository.LoanRepository;
import org.example.library.repository.ReaderRepository;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class LoanService {

    private static final int MAX_ACTIVE_LOANS = 3;
    private static final int LOAN_DAYS = 14;

    private final LoanRepository loanRepository;
    private final BookRepository bookRepository;
    private final ReaderRepository readerRepository;

    public LoanService(LoanRepository loanRepository, BookRepository bookRepository,
                       ReaderRepository readerRepository) {
        this.loanRepository = loanRepository;
        this.bookRepository = bookRepository;
        this.readerRepository = readerRepository;
    }

    /**
     * Выдача книги: правила 1, 2, 3, 4
     */
    public LoanResponse issue(LoanRequest request) {
        Reader reader = readerRepository.findById(request.readerId())
                .orElseThrow(() -> new NotFoundException("Читатель с id=" + request.readerId() + " не найден"));
        Book book = bookRepository.findById(request.bookId())
                .orElseThrow(() -> new NotFoundException("Книга с id=" + request.bookId() + " не найдена"));

        LocalDate today = LocalDate.now();

        if (book.getAvailableCopies() <= 0) { // правило 1
            throw new ConflictException("Нет свободных экземпляров книги");
        }
        if (loanRepository.existsByReaderIdAndReturnDateIsNullAndDueDateBefore(reader.getId(), today)) { // правило 3
            throw new ConflictException("У читателя есть просроченная выдача");
        }
        if (loanRepository.countByReaderIdAndReturnDateIsNull(reader.getId()) >= MAX_ACTIVE_LOANS) { // правило 2
            throw new ConflictException("У читателя уже " + MAX_ACTIVE_LOANS + " невозвращённых книги");
        }

        book.setAvailableCopies(book.getAvailableCopies() - 1); // правило 4

        Loan loan = new Loan();
        loan.setBook(book);
        loan.setReader(reader);
        loan.setLoanDate(today);
        loan.setDueDate(today.plusDays(LOAN_DAYS));
        return toResponse(loanRepository.save(loan));
    }

    /**
     * Возврат книги: правила 4, 5
     */
    public LoanResponse returnLoan(Long loanId) {
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new NotFoundException("Выдача с id=" + loanId + " не найдена"));
        if (loan.getReturnDate() != null) { // правило 5
            throw new ConflictException("Эта выдача уже возвращена");
        }
        loan.setReturnDate(LocalDate.now());
        Book book = loan.getBook();
        book.setAvailableCopies(book.getAvailableCopies() + 1); // правило 4
        // сущности управляются Hibernate в транзакции, изменения сохранятся сами (dirty checking)
        return toResponse(loan);
    }

    @Transactional(readOnly = true)
    public List<LoanResponse> getAll(Long readerId, Boolean active) {
        Specification<Loan> spec = (root, query, cb) -> cb.conjunction();
        if (readerId != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("reader").get("id"), readerId));
        }
        if (active != null) {
            spec = spec.and((root, query, cb) -> active
                    ? cb.isNull(root.get("returnDate"))
                    : cb.isNotNull(root.get("returnDate")));
        }
        return loanRepository.findAll(spec).stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<LoanResponse> getOverdue() {
        return loanRepository.findByReturnDateIsNullAndDueDateBefore(LocalDate.now())
                .stream().map(this::toResponse).toList();
    }

    private LoanResponse toResponse(Loan l) {
        boolean overdue = l.getReturnDate() == null && l.getDueDate().isBefore(LocalDate.now());
        return new LoanResponse(l.getId(), l.getBook().getId(), l.getBook().getTitle(),
                l.getReader().getId(), l.getReader().getFullName(),
                l.getLoanDate(), l.getDueDate(), l.getReturnDate(), overdue);
    }
}
