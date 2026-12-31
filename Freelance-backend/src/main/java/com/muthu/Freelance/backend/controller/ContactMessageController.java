package com.muthu.Freelance.backend.controller;

import com.muthu.Freelance.backend.model.ContactMessage;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import tools.jackson.databind.json.JsonMapper;

@RestController
@RequestMapping("/api")
public class ContactMessageController {

    private final Path inbox;
    private final JsonMapper mapper = JsonMapper.builder().build();

    public ContactMessageController(@Value("${app.inbox-path:contact-messages.jsonl}") String path) {
        this.inbox = Path.of(path);
    }

    @PostMapping("/messages")
    public ResponseEntity<?> createMessage(@Valid @RequestBody ContactMessage message, BindingResult bindingResult) {
        if (bindingResult.hasErrors()) {
            Map<String, String> errors = new LinkedHashMap<>();
            bindingResult.getFieldErrors().forEach(error -> errors.put(error.getField(), error.getDefaultMessage()));
            return ResponseEntity.badRequest().body(Map.of("errors", errors));
        }

        message.setName(clean(message.getName()));

        message.setEmail(clean(message.getEmail()));
        message.setMessage(clean(message.getMessage()));
        message.setCreatedAt(Instant.now());

        String savedId = UUID.randomUUID().toString();
        appendMessage(savedId, message);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "id", savedId,
                "message", "Message saved"
        ));
    }

    private synchronized void appendMessage(String id, ContactMessage message) {
        message.setId(id);
        String line = mapper.writeValueAsString(message) + System.lineSeparator();
        try {
            Files.writeString(inbox, line, StandardCharsets.UTF_8,
                    StandardOpenOption.CREATE, StandardOpenOption.APPEND);
        } catch (IOException exception) {
            throw new IllegalStateException("Unable to save contact message", exception);
        }
    }

    private String clean(String value) {
        return value == null ? null : value.trim();
    }
}
