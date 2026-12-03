package com.biblioteca;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class IntegracaoTest {
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper mapper;

    @Test
    void deveVincularLivroAAutor() throws Exception {
        String autor = mvc.perform(post("/api/autores").contentType("application/json")
                .content("{\"nome\":\"Machado de Assis\"}"))
            .andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
        long autorId = mapper.readTree(autor).get("id").asLong();
        String livro = mvc.perform(post("/api/livros").contentType("application/json")
                .content("{\"titulo\":\"Dom Casmurro\",\"autor\":{\"id\":" + autorId + "}}"))
            .andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
        long livroId = mapper.readTree(livro).get("id").asLong();
        mvc.perform(get("/api/livros/" + livroId))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.autor.id").value(autorId))
            .andExpect(jsonPath("$.autor.nome").value("Machado de Assis"));
    }
}
