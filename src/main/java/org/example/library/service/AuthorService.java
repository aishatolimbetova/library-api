package org.example.library.service;

import org.example.library.dto.AuthorRequest;
import org.example.library.dto.AuthorResponse;
import org.example.library.entity.Author;
import org.example.library.exception.ConflictException;
import org.example.library.exception.NotFoundException;
import org.example.library.repository.AuthorRepository;
import org.example.library.repository.BookRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class AuthorService {

    private final AuthorRepository authorRepository;
    private final BookRepository bookRepository;

    public AuthorService(AuthorRepository authorRepository, BookRepository bookRepository) {
        this.authorRepository = authorRepository;
        this.bookRepository = bookRepository;
    }

    public AuthorResponse create(AuthorRequest request) {
        Author author = new Author();
        apply(author, request);
        return toResponse(authorRepository.save(author));
    }

    @Transactional(readOnly = true)
    public List<AuthorResponse> getAll() {
        return authorRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public AuthorResponse getById(Long id) {
        return toResponse(find(id));
    }

    public AuthorResponse update(Long id, AuthorRequest request) {
        Author author = find(id);
        apply(author, request);
        return toResponse(author);
    }

    public void delete(Long id) {
        Author author = find(id);
        if (bookRepository.existsByAuthorId(id)) {
            throw new ConflictException("Нельзя удалить автора: у него есть книги");
        }
        authorRepository.delete(author);
    }

    private Author find(Long id) {
        return authorRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Автор с id=" + id + " не найден"));
    }

    private void apply(Author author, AuthorRequest r) {
        author.setFullName(r.fullName());
        author.setBirthYear(r.birthYear());
    }

    private AuthorResponse toResponse(Author a) {
        return new AuthorResponse(a.getId(), a.getFullName(), a.getBirthYear());
    }
}
