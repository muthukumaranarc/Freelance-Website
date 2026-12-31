package com.muthu.Freelance.backend;

import com.muthu.Freelance.backend.controller.ContactMessageController;
import com.muthu.Freelance.backend.model.ContactMessage;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import tools.jackson.databind.json.JsonMapper;

import java.nio.file.Files;
import java.nio.file.Path;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class ContactMessageControllerTests {
    @TempDir Path directory;
    private MockMvc mvc;
    private Path inbox;

    @BeforeEach
    void setup() {
        inbox = directory.resolve("inbox.jsonl");
        mvc = MockMvcBuilders.standaloneSetup(new ContactMessageController(inbox.toString())).build();
    }

    @Test
    void savesOneRecordAndReturnsOnlyReceipt() throws Exception {
        String response = mvc.perform(post("/api/messages").contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"name":" Example ","email":"test@example.invalid","message":"Website\\nwith a\\ttab","id":"forged"}
                    """))
                .andExpect(status().isCreated()).andExpect(jsonPath("$.id").isNotEmpty())
                .andExpect(jsonPath("$.email").doesNotExist()).andReturn().getResponse().getContentAsString();
        var lines = Files.readAllLines(inbox);
        assertEquals(1, lines.size());
        var saved = JsonMapper.builder().build().readValue(lines.getFirst(), ContactMessage.class);
        assertEquals("Example", saved.getName());
        assertEquals("Website\nwith a\ttab", saved.getMessage());
        assertNotEquals("forged", saved.getId());
        assertTrue(response.contains(saved.getId()));
    }

    @Test
    void rejectsInvalidDetailsWithoutWriting() throws Exception {
        mvc.perform(post("/api/messages").contentType(MediaType.APPLICATION_JSON)
                .content("{\"name\":\" \",\"email\":\"invalid\",\"message\":\"\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.email").exists())
                .andExpect(jsonPath("$.errors.name").exists())
                .andExpect(jsonPath("$.errors.message").exists());
        assertFalse(Files.exists(inbox));
    }
}
