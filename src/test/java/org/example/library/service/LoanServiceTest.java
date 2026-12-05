package org.example.library.service;

import org.example.library.dto.LoanRequest;
import org.example.library.dto.LoanResponse;
import org.example.library.entity.Book;
import org.example.library.entity.Loan;
import org.example.library.entity.Reader;
import org.example.library.exception.ConflictException;
import org.example.library.repository.BookRepository;
import org.example.library.repository.LoanRepository;
import org.example.library.repository.ReaderRepository;
import org.example.library.service.LoanService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class LoanServiceTest {

    @Mock LoanRepository loanRepository;
    @Mock BookRepository bookRepository;
    @Mock ReaderRepository readerRepository;
    @InjectMocks
    LoanService loanService;

    private Book book(int available) {
        Book b = new Book();
        b.setId(1L);
        b.setTitle("Test book");
        b.setTotalCopies(5);
        b.setAvailableCopies(available);
        return b;
    }

    private Reader reader() {
        Reader r = new Reader();
        r.setId(1L);
        r.setFullName("Test reader");
        return r;
    }

    private void stubFound(Book book) {
        when(readerRepository.findById(1L)).thenReturn(Optional.of(reader()));
        when(bookRepository.findById(1L)).thenReturn(Optional.of(book));
    }

    @Test
    void issue_noAvailableCopies_throwsConflict() { // правило 1
        stubFound(book(0));
        assertThrows(ConflictException.class, () -> loanService.issue(new LoanRequest(1L, 1L)));
        verify(loanRepository, never()).save(any());
    }

    @Test
    void issue_readerHasThreeActiveLoans_throwsConflict() { // правило 2
        stubFound(book(2));
        when(loanRepository.countByReaderIdAndReturnDateIsNull(1L)).thenReturn(3L);
        assertThrows(ConflictException.class, () -> loanService.issue(new LoanRequest(1L, 1L)));
        verify(loanRepository, never()).save(any());
    }

    @Test
    void issue_readerHasOverdueLoan_throwsConflict() { // правило 3
        stubFound(book(2));
        when(loanRepository.existsByReaderIdAndReturnDateIsNullAndDueDateBefore(eq(1L), any(LocalDate.class)))
                .thenReturn(true);
        assertThrows(ConflictException.class, () -> loanService.issue(new LoanRequest(1L, 1L)));
        verify(loanRepository, never()).save(any());
    }

    @Test
    void issue_success_decreasesAvailableCopiesAndSetsDueDate() {
        Book b = book(2);
        stubFound(b);
        when(loanRepository.save(any(Loan.class))).thenAnswer(inv -> inv.getArgument(0));

        LoanResponse response = loanService.issue(new LoanRequest(1L, 1L));

        assertEquals(1, b.getAvailableCopies());
        assertEquals(LocalDate.now().plusDays(14), response.dueDate());
        assertNull(response.returnDate());
    }

    @Test
    void returnLoan_success_increasesAvailableCopies() { // правило 4
        Book b = book(2);
        Loan loan = new Loan();
        loan.setId(10L);
        loan.setBook(b);
        loan.setReader(reader());
        loan.setLoanDate(LocalDate.now().minusDays(3));
        loan.setDueDate(LocalDate.now().plusDays(11));
        when(loanRepository.findById(10L)).thenReturn(Optional.of(loan));

        LoanResponse response = loanService.returnLoan(10L);

        assertEquals(3, b.getAvailableCopies());
        assertNotNull(response.returnDate());
    }

    @Test
    void returnLoan_alreadyReturned_throwsConflict() { // правило 5
        Book b = book(2);
        Loan loan = new Loan();
        loan.setId(10L);
        loan.setBook(b);
        loan.setReader(reader());
        loan.setDueDate(LocalDate.now());
        loan.setReturnDate(LocalDate.now());
        when(loanRepository.findById(10L)).thenReturn(Optional.of(loan));

        assertThrows(ConflictException.class, () -> loanService.returnLoan(10L));
        assertEquals(2, b.getAvailableCopies());
    }
}
