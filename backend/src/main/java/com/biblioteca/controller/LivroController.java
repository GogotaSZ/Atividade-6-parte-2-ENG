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
@RequestMapping("/api/livros")
@CrossOrigin
@RequiredArgsConstructor
public class LivroController {
    private final LivroRepository repository;
    private final AutorRepository autores;

    private Autor resolverAutor(Livro livro) {
        Long id = livro.getAutor().getId();
        if (id == null) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Informe o id do autor");
        return autores.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Autor inexistente"));
    }

    @GetMapping
    public List<Livro> listar() {
        return repository.findAllByOrderByTituloAsc();
    }

    @GetMapping("/{id}")
    public Livro buscar(@PathVariable Long id) {
        return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Livro criar(@Valid @RequestBody Livro dados) {
        dados.setId(null);
        dados.setAutor(resolverAutor(dados));
        return repository.save(dados);
    }

    @PutMapping("/{id}")
    public Livro atualizar(@PathVariable Long id, @Valid @RequestBody Livro dados) {
        Livro atual = buscar(id);
        atual.setTitulo(dados.getTitulo());
        atual.setIsbn(dados.getIsbn());
        atual.setAnoPublicacao(dados.getAnoPublicacao());
        atual.setGenero(dados.getGenero());
        atual.setAutor(resolverAutor(dados));
        return repository.save(atual);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id) {
        repository.delete(buscar(id));
    }

    @GetMapping("/autor/{autorId}")
    public List<Livro> listarPorAutor(@PathVariable Long autorId) {
        return repository.findByAutorIdOrderByTituloAsc(autorId);
    }
}
