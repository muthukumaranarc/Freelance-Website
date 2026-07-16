package com.muthu.Freelance.backend.controller;

import com.muthu.Freelance.backend.model.ContactInfo;
import com.muthu.Freelance.backend.repository.ContactInfoRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ContactInfoController {

    private final ContactInfoRepository contactInfoRepository;

    public ContactInfoController(ContactInfoRepository contactInfoRepository) {
        this.contactInfoRepository = contactInfoRepository;
    }

    @GetMapping("/contact")
    public ResponseEntity<ContactInfo> getContactInfo() {
        List<ContactInfo> all = contactInfoRepository.findAll();
        if (all.isEmpty()) {
            // Return mock/default ContactInfo if empty
            ContactInfo defaultContact = new ContactInfo(
                "https://www.instagram.com/m.muthukumaran_55",
                "https://www.linkedin.com/in/muthukumaranarc00",
                "muthukumaran.freelance@gmail.com",
                "https://wa.me/8610760407"
            );
            return ResponseEntity.ok(defaultContact);
        }
        return ResponseEntity.ok(all.get(0));
    }

    @PutMapping("/admin/contact")
    public ResponseEntity<ContactInfo> updateContactInfo(@RequestBody ContactInfo contactInfoDto) {
        List<ContactInfo> all = contactInfoRepository.findAll();
        ContactInfo contactInfo;
        if (all.isEmpty()) {
            contactInfo = new ContactInfo();
        } else {
            contactInfo = all.get(0);
        }

        contactInfo.setInstagramUrl(contactInfoDto.getInstagramUrl());
        contactInfo.setLinkedinUrl(contactInfoDto.getLinkedinUrl());
        contactInfo.setEmailAddress(contactInfoDto.getEmailAddress());
        contactInfo.setWhatsappUrl(contactInfoDto.getWhatsappUrl());

        ContactInfo saved = contactInfoRepository.save(contactInfo);
        return ResponseEntity.ok(saved);
    }
}
