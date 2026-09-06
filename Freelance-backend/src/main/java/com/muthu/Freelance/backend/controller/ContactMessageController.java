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

@RestController
@RequestMapping("/api")
public class ContactMessageController {

    @PostMapping("/messages")
    public ResponseEntity<?> createMessage(@Valid @RequestBody ContactMessage message, BindingResult bindingResult) {
        if (bindingResult.hasErrors()) {
            Map<String, String> errors = new LinkedHashMap<>();
            bindingResult.getFieldErrors().forEach(error -> errors.put(error.getField(), error.getDefaultMessage()));
            return ResponseEntity.badRequest().body(Map.of("errors", errors));
        }

        message.setId(null);
        message.setName(clean(message.getName()));
        
        message.setEmail(clean(message.getEmail()));
        message.setMessage(clean(message.getMessage()));
        message.setCreatedAt(Instant.now());

        String savedId = String.valueOf(System.currentTimeMillis());
        appendMessage(savedId, message);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "id", savedId,
                "message", "Message sent successfully"
        ));
    }

    private void appendMessage(String id, ContactMessage message) {
        String line = String.format(
                "{\"id\":\"%s\",\"createdAt\":\"%s\",\"name\":\"%s\",\"email\":\"%s\",\"message\":\"%s\"}%n",
                escape(id),
                escape(String.valueOf(message.getCreatedAt())),
                escape(message.getName()),
                escape(message.getEmail()),
                escape(message.getMessage())
        );

        try {
            Files.writeString(
                    Path.of("contact-messages.jsonl"),
                    line,
                    StandardCharsets.UTF_8,
                    StandardOpenOption.CREATE,
                    StandardOpenOption.APPEND
            );
        } catch (IOException ioException) {
            throw new IllegalStateException("Unable to save contact message", ioException);
        }
    }

    private String escape(String value) {
        return value == null
                ? ""
                : value.replace("\\", "\\\\").replace("\"", "\\\"").replace("\r", "\\r").replace("\n", "\\n");
    }

    private String clean(String value) {
        return value == null ? null : value.trim();
    }
}
