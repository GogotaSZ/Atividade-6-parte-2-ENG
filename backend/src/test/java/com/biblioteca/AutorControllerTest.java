package com.biblioteca;

import com.biblioteca.controller.AutorController;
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

@WebMvcTest(AutorController.class)
class AutorControllerTest {
    @Autowired MockMvc mvc;
    @MockBean AutorRepository repository;

    @Test
    void deveCriarComSucesso() throws Exception {
        when(repository.save(any(Autor.class))).thenAnswer(call -> {
            Autor salvo = call.getArgument(0);
            salvo.setId(2L);
            return salvo;
        });
        mvc.perform(post("/api/autores").contentType("application/json")
                .content("{\"nome\":\"Machado de Assis\"}"))
            .andExpect(status().isCreated()).andExpect(jsonPath("$.id").value(2));
    }

    @Test
    void deveRetornar404ParaIdInexistente() throws Exception {
        when(repository.findById(99L)).thenReturn(Optional.empty());
        mvc.perform(get("/api/autores/99")).andExpect(status().isNotFound());
    }
}
