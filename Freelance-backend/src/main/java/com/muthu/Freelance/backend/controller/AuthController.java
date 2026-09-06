package com.muthu.Freelance.backend.controller;

import com.muthu.Freelance.backend.config.JwtUtil;
import com.muthu.Freelance.backend.dto.AuthResponse;
import com.muthu.Freelance.backend.dto.LoginRequest;
import com.muthu.Freelance.backend.service.AdminAuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AdminAuthService adminAuthService;
    private final JwtUtil jwtUtil;

    public AuthController(AdminAuthService adminAuthService, JwtUtil jwtUtil) {
        this.adminAuthService = adminAuthService;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest loginRequest) {
        return disabled();
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyToken(@RequestBody Map<String, String> body) {
        return disabled();
    }

    private ResponseEntity<?> disabled() {
        return ResponseEntity.status(HttpStatus.GONE)
                .body(Map.of("message", "Admin feature is disabled"));
    }
}
