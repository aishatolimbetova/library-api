package org.example.library.dto;

import jakarta.validation.constraints.*;

public record AuthorRequest(
        @NotBlank String fullName,
        @NotNull @Positive Integer birthYear) {}