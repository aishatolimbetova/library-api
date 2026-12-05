
package org.example.library.service;

import org.example.library.dto.BookRequest;
import org.example.library.dto.BookResponse;
import org.example.library.dto.PageResponse;
import org.example.library.entity.Author;
import org.example.library.entity.Book;
import org.example.library.exception.BadRequestException;
import org.example.library.exception.ConflictException;
import org.example.library.exception.NotFoundException;
import org.example.library.repository.AuthorRepository;
import org.example.library.repository.BookRepository;
import org.example.library.repository.LoanRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class BookService {

    private final BookRepository bookRepository;
    private final AuthorRepository authorRepository;
    private final LoanRepository loanRepository;

    public BookService(BookRepository bookRepository, AuthorRepository authorRepository,
                       LoanRepository loanRepository) {
        this.bookRepository = bookRepository;
        this.authorRepository = authorRepository;
        this.loanRepository = loanRepository;
    }

    public BookResponse create(BookRequest r) {
        Author author = findAuthor(r.authorId());
        if (bookRepository.existsByIsbn(r.isbn())) {
            throw new ConflictException("Книга с ISBN " + r.isbn() + " уже существует");
        }
        Book book = new Book();
        book.setTitle(r.title());
        book.setIsbn(r.isbn());
        book.setPublishYear(r.publishYear());
        book.setTotalCopies(r.totalCopies());
        book.setAvailableCopies(r.totalCopies());
        book.setAuthor(author);
        return toResponse(bookRepository.save(book));
    }

    @Transactional(readOnly = true)
    public PageResponse<BookResponse> getAll(String title, Long authorId, Pageable pageable) {
        Specification<Book> spec = (root, query, cb) -> cb.conjunction();
        if (title != null && !title.isBlank()) {
            String pattern = "%" + title.toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("title")), pattern));
        }
        if (authorId != null) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("author").get("id"), authorId));
        }
        Page<Book> page = bookRepository.findAll(spec, pageable);
        return new PageResponse<>(page.getContent().stream().map(this::toResponse).toList(),
                page.getNumber(), page.getSize(), page.getTotalElements(), page.getTotalPages());
    }

    @Transactional(readOnly = true)
    public BookResponse getById(Long id) {
        return toResponse(find(id));
    }

    public BookResponse update(Long id, BookRequest r) {
        Book book = find(id);
        Author author = findAuthor(r.authorId());
        if (bookRepository.existsByIsbnAndIdNot(r.isbn(), id)) {
            throw new ConflictException("Книга с ISBN " + r.isbn() + " уже существует");
        }
        long onLoan = loanRepository.countByBookIdAndReturnDateIsNull(id);
        if (r.totalCopies() < onLoan) { // правило 6
            throw new BadRequestException("totalCopies не может быть меньше числа экземпляров у читателей (" + onLoan + ")");
        }
        book.setTitle(r.title());
        book.setIsbn(r.isbn());
        book.setPublishYear(r.publishYear());
        book.setTotalCopies(r.totalCopies());
        book.setAvailableCopies((int) (r.totalCopies() - onLoan));
        book.setAuthor(author);
        return toResponse(book);
    }

    public void delete(Long id) {
        Book book = find(id);
        if (loanRepository.countByBookIdAndReturnDateIsNull(id) > 0) { // правило 8
            throw new ConflictException("Нельзя удалить книгу: есть невозвращённые выдачи");
        }
        if (loanRepository.existsByBookId(id)) {
            throw new ConflictException("Нельзя удалить книгу: есть история выдач");
        }
        bookRepository.delete(book);
    }

    private Book find(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Книга с id=" + id + " не найдена"));
    }

    private Author findAuthor(Long id) {
        return authorRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Автор с id=" + id + " не найден"));
    }

    private BookResponse toResponse(Book b) {
        return new BookResponse(b.getId(), b.getTitle(), b.getIsbn(), b.getPublishYear(),
                b.getTotalCopies(), b.getAvailableCopies(),
                b.getAuthor().getId(), b.getAuthor().getFullName());
    }
}
