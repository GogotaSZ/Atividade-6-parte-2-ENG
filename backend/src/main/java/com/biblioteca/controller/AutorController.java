package com.biblioteca.controller;

import com.biblioteca.model.*;
import com.biblioteca.repository.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/autores")
@CrossOrigin
@RequiredArgsConstructor
public class AutorController {
    private final AutorRepository repository;

    @GetMapping
    public List<Autor> listar() {
        return repository.findAllByOrderByNomeAsc();
    }

    @GetMapping("/{id}")
    public Autor buscar(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Autor criar(@Valid @RequestBody Autor dados) {
        dados.setId(null);
        return repository.save(dados);
    }

    @PutMapping("/{id}")
    public Autor atualizar(@PathVariable Long id, @Valid @RequestBody Autor dados) {
        Autor atual = buscar(id);
        atual.setNome(dados.getNome());
        atual.setNacionalidade(dados.getNacionalidade());
        atual.setDataNascimento(dados.getDataNascimento());
        return repository.save(atual);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id) {
        repository.delete(buscar(id));
    }
    
    @ExceptionHandler(org.springframework.dao.DataIntegrityViolationException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    public String conflito() {
        return "Exclua primeiro os livros vinculados ao autor.";
    }
}
