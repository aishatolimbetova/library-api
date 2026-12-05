package org.example.library.dto;
import jakarta.validation.constraints.*;

public record BookRequest(
        @NotBlank String title,
        @NotBlank String isbn,
        @NotNull @Positive Integer publishYear,
        @NotNull @Min(1) Integer totalCopies,
        @NotNull Long authorId) {}

