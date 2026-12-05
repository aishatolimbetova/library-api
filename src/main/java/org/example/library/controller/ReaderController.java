package org.example.library.controller;

import jakarta.validation.Valid;
import org.example.library.dto.ReaderRequest;
import org.example.library.dto.ReaderResponse;
import org.example.library.service.ReaderService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/readers")
public class ReaderController {

    private final ReaderService readerService;

    public ReaderController(ReaderService readerService) {
        this.readerService = readerService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ReaderResponse create(@Valid @RequestBody ReaderRequest request) {
        return readerService.create(request);
    }

    @GetMapping
    public List<ReaderResponse> getAll() {
        return readerService.getAll();
    }

    @GetMapping("/{id}")
    public ReaderResponse getById(@PathVariable Long id) {
        return readerService.getById(id);
    }

    @PutMapping("/{id}")
    public ReaderResponse update(@PathVariable Long id, @Valid @RequestBody ReaderRequest request) {
        return readerService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        readerService.delete(id);
    }
}