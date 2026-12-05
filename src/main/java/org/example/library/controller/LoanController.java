package org.example.library.controller;

import jakarta.validation.Valid;
import org.example.library.dto.LoanRequest;
import org.example.library.dto.LoanResponse;
import org.example.library.service.LoanService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController@RequestMapping("/api/loans")
public class LoanController {

    private final LoanService loanService;

    public LoanController(LoanService loanService) {
        this.loanService = loanService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public LoanResponse issue(@Valid @RequestBody LoanRequest request) {
        return loanService.issue(request);
    }

    @PostMapping("/{id}/return")
    public LoanResponse returnLoan(@PathVariable Long id) {
        return loanService.returnLoan(id);
    }

    @GetMapping
    public List<LoanResponse> getAll(@RequestParam(required = false) Long readerId,
                              @RequestParam(required = false) Boolean active) {
        return loanService.getAll(readerId, active);
    }

    @GetMapping("/overdue")
    public List<LoanResponse> getOverdue() {
        return loanService.getOverdue();
    }
}
