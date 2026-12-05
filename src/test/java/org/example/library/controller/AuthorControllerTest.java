package org.example.library.controller;

import org.example.library.controller.AuthorController;
import org.example.library.dto.AuthorResponse;
import org.example.library.exception.NotFoundException;
import org.example.library.service.AuthorService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(AuthorController.class)
class AuthorControllerTest {

    @Autowired MockMvc mockMvc;
    @MockBean AuthorService authorService;

    @Test
    void createAuthor_validRequest_returns201() throws Exception {
        when(authorService.create(any())).thenReturn(new AuthorResponse(1L, "Abai Kunanbayuly", 1845));

        mockMvc.perform(post("/api/authors")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"fullName\":\"Abai Kunanbayuly\",\"birthYear\":1845}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.fullName").value("Abai Kunanbayuly"));
    }

    @Test
    void createAuthor_blankName_returns400WithErrorJson() throws Exception {
        mockMvc.perform(post("/api/authors")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"fullName\":\"\",\"birthYear\":1845}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.path").value("/api/authors"))
                .andExpect(jsonPath("$.timestamp").exists());
    }

    @Test
    void getAuthor_notFound_returns404() throws Exception {
        when(authorService.getById(99L)).thenThrow(new NotFoundException("Автор не найден"));

        mockMvc.perform(get("/api/authors/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message").value("Автор не найден"));
    }
}