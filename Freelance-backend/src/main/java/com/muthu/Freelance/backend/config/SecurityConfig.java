package com.muthu.Freelance.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

/**
 * Standalone security configuration.
 * Defines the PasswordEncoder bean independently so no other
 * configuration class depends on its own bean definitions (avoiding
 * circular dependencies in Spring Boot 4.x).
 */
@Configuration
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
