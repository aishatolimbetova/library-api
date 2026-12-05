

package org.example.library.service;

import org.example.library.dto.ReaderRequest;
import org.example.library.dto.ReaderResponse;
import org.example.library.entity.Reader;
import org.example.library.exception.ConflictException;
import org.example.library.exception.NotFoundException;
import org.example.library.repository.LoanRepository;
import org.example.library.repository.ReaderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class ReaderService {

    private final ReaderRepository readerRepository;
    private final LoanRepository loanRepository;

    public ReaderService(ReaderRepository readerRepository, LoanRepository loanRepository) {
        this.readerRepository = readerRepository;
        this.loanRepository = loanRepository;
    }

    public ReaderResponse create(ReaderRequest r) {
        if (readerRepository.existsByEmail(r.email())) { // правило 7
            throw new ConflictException("Читатель с email " + r.email() + " уже существует");
        }
        Reader reader = new Reader();
        apply(reader, r);
        return toResponse(readerRepository.save(reader));
    }

    @Transactional(readOnly = true)
    public List<ReaderResponse> getAll() {
        return readerRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public ReaderResponse getById(Long id) {
        return toResponse(find(id));
    }

    public ReaderResponse update(Long id, ReaderRequest r) {
        Reader reader = find(id);
        if (readerRepository.existsByEmailAndIdNot(r.email(), id)) {
            throw new ConflictException("Читатель с email " + r.email() + " уже существует");
        }
        apply(reader, r);
        return toResponse(reader);
    }

    public void delete(Long id) {
        Reader reader = find(id);
        if (loanRepository.countByReaderIdAndReturnDateIsNull(id) > 0) { // правило 8
            throw new ConflictException("Нельзя удалить читателя: есть невозвращённые выдачи");
        }
        if (loanRepository.existsByReaderId(id)) {
            throw new ConflictException("Нельзя удалить читателя: есть история выдач");
        }
        readerRepository.delete(reader);
    }

    private Reader find(Long id) {
        return readerRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Читатель с id=" + id + " не найден"));
    }

    private void apply(Reader reader, ReaderRequest r) {
        reader.setFullName(r.fullName());
        reader.setEmail(r.email());
        reader.setPhone(r.phone());
    }

    private ReaderResponse toResponse(Reader r) {
        return new ReaderResponse(r.getId(), r.getFullName(), r.getEmail(), r.getPhone());
    }
}
