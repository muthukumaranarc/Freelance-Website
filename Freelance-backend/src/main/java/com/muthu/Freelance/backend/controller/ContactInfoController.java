package com.muthu.Freelance.backend.controller;

import com.muthu.Freelance.backend.model.ContactInfo;
import com.muthu.Freelance.backend.repository.ContactInfoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ContactInfoController {

    private final ContactInfoRepository contactInfoRepository;

    public ContactInfoController(ContactInfoRepository contactInfoRepository) {
        this.contactInfoRepository = contactInfoRepository;
    }

    @GetMapping("/contact")
    public ResponseEntity<?> getContactInfo() {
        return disabled();
    }

    @PutMapping("/admin/contact")
    public ResponseEntity<?> updateContactInfo(@RequestBody ContactInfo contactInfoDto) {
        return disabled();
    }

    private ResponseEntity<?> disabled() {
        return ResponseEntity.status(HttpStatus.GONE)
                .body(Map.of("message", "Backend content data is disabled"));
    }
}
