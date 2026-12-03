package com.biblioteca;

import com.biblioteca.controller.LivroController;
import com.biblioteca.model.*;
import com.biblioteca.repository.*;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;
import java.util.Optional;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(LivroController.class)
class LivroControllerTest {
    @Autowired MockMvc mvc;
    @MockBean LivroRepository repository;
    @MockBean AutorRepository autores;

    @Test
    void deveCriarComSucesso() throws Exception {
        Autor autor = new Autor();
        autor.setId(1L);
        when(autores.findById(1L)).thenReturn(Optional.of(autor));
        when(repository.save(any(Livro.class))).thenAnswer(call -> {
            Livro salvo = call.getArgument(0);
            salvo.setId(2L);
            return salvo;
        });
        mvc.perform(post("/api/livros").contentType("application/json")
                .content("{\"titulo\":\"Dom Casmurro\",\"autor\":{\"id\":1}}"))
            .andExpect(status().isCreated()).andExpect(jsonPath("$.id").value(2));
    }

    @Test
    void deveRetornar404ParaIdInexistente() throws Exception {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        mvc.perform(get("/api/livros/99")).andExpect(status().isNotFound());
    }
}
