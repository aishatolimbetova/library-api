package org.example.library.repository;


import org.example.library.entity.Loan;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.time.LocalDate;
import java.util.List;

public
interface LoanRepository extends JpaRepository<Loan, Long>, JpaSpecificationExecutor<Loan> {

    @Override
    @EntityGraph(attributePaths = {"book", "reader"})
    List<Loan> findAll(Specification<Loan> spec);

    @EntityGraph(attributePaths = {"book", "reader"})
    List<Loan> findByReturnDateIsNullAndDueDateBefore(LocalDate date);

    long countByReaderIdAndReturnDateIsNull(Long readerId);
    long countByBookIdAndReturnDateIsNull(Long bookId);
    boolean existsByReaderIdAndReturnDateIsNullAndDueDateBefore(Long readerId, LocalDate date);
    boolean existsByBookId(Long bookId);
    boolean existsByReaderId(Long readerId);
}
