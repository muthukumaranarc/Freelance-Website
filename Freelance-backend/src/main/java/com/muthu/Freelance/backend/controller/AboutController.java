package com.muthu.Freelance.backend.controller;

import com.muthu.Freelance.backend.model.About;
import com.muthu.Freelance.backend.repository.AboutRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class AboutController {

    private final AboutRepository aboutRepository;

    public AboutController(AboutRepository aboutRepository) {
        this.aboutRepository = aboutRepository;
    }

    @GetMapping("/about")
    public ResponseEntity<?> getAbout() {
        return disabled();
    }

    @PutMapping("/admin/about")
    public ResponseEntity<?> updateAbout(@RequestBody About aboutDto) {
        return disabled();
    }

    private ResponseEntity<?> disabled() {
        return ResponseEntity.status(HttpStatus.GONE)
                .body(Map.of("message", "Backend content data is disabled"));
    }
}
