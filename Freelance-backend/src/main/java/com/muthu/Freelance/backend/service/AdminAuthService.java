package com.muthu.Freelance.backend.service;

import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

/**
 * Handles admin password hashing and verification.
 *
 * This is separated from AppConfig to avoid circular dependencies:
 * AppConfig no longer needs to inject or define PasswordEncoder.
 * AuthController injects this service instead of AppConfig.
 */
@Service
public class AdminAuthService {

    private static final Logger log = LoggerFactory.getLogger(AdminAuthService.class);

    private final PasswordEncoder passwordEncoder;
    private final String adminPassword;
    private String adminPasswordHash;

    public AdminAuthService(PasswordEncoder passwordEncoder,
                            @Value("${app.admin.password}") String adminPassword) {
        this.passwordEncoder = passwordEncoder;
        this.adminPassword = adminPassword;
    }

    @PostConstruct
    public void init() {
        this.adminPasswordHash = passwordEncoder.encode(adminPassword);
        log.info("Admin password hashed and loaded");
    }

    /**
     * Verify a candidate password against the stored admin password hash.
     */
    public boolean authenticate(String candidatePassword) {
        return passwordEncoder.matches(candidatePassword, adminPasswordHash);
    }
}
