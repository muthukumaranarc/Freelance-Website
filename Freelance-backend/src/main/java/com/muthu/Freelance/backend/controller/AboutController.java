package com.muthu.Freelance.backend.controller;

import com.muthu.Freelance.backend.model.About;
import com.muthu.Freelance.backend.repository.AboutRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api")
public class AboutController {

    private final AboutRepository aboutRepository;

    public AboutController(AboutRepository aboutRepository) {
        this.aboutRepository = aboutRepository;
    }

    @GetMapping("/about")
    public ResponseEntity<About> getAbout() {
        List<About> all = aboutRepository.findAll();
        if (all.isEmpty()) {
            // Return mock/default About if empty
            About defaultAbout = new About(
                "ABOUT",
                "Beyond the Code",
                Arrays.asList(
                    "I'm Muthukumaran, a passionate Full-Stack Developer focused on building impactful digital experiences with Spring Boot, React, and modern technologies.",
                    "My journey started with curiosity and grew into a mission to create solutions that solve real-world problems. From designing intuitive interfaces to building scalable backend systems, I enjoy turning ideas into functional products.",
                    "Beyond development, I'm deeply interested in AI, product building, freelancing, and continuous self-growth. I believe technology is not just about writing code - it's about creating meaningful experiences that make life better."
                ),
                "https://muthukumaran-portfolio.web.app"
            );
            return ResponseEntity.ok(defaultAbout);
        }
        return ResponseEntity.ok(all.get(0));
    }

    @PutMapping("/admin/about")
    public ResponseEntity<About> updateAbout(@RequestBody About aboutDto) {
        List<About> all = aboutRepository.findAll();
        About about;
        if (all.isEmpty()) {
            about = new About();
        } else {
            about = all.get(0);
        }

        about.setLabel(aboutDto.getLabel());
        about.setTitle(aboutDto.getTitle());
        about.setParagraphs(aboutDto.getParagraphs());
        about.setPortfolioLink(aboutDto.getPortfolioLink());

        About saved = aboutRepository.save(about);
        return ResponseEntity.ok(saved);
    }
}
