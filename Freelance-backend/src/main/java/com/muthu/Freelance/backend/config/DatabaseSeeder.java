package com.muthu.Freelance.backend.config;

import com.muthu.Freelance.backend.model.About;
import com.muthu.Freelance.backend.model.ContactInfo;
import com.muthu.Freelance.backend.model.ServiceItem;
import com.muthu.Freelance.backend.repository.AboutRepository;
import com.muthu.Freelance.backend.repository.ContactInfoRepository;
import com.muthu.Freelance.backend.repository.ServiceItemRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DatabaseSeeder.class);

    private final AboutRepository aboutRepository;
    private final ContactInfoRepository contactInfoRepository;
    private final ServiceItemRepository serviceItemRepository;

    public DatabaseSeeder(AboutRepository aboutRepository,
                          ContactInfoRepository contactInfoRepository,
                          ServiceItemRepository serviceItemRepository) {
        this.aboutRepository = aboutRepository;
        this.contactInfoRepository = contactInfoRepository;
        this.serviceItemRepository = serviceItemRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        seedAbout();
        seedContactInfo();
        seedServices();
    }

    private void seedAbout() {
        if (aboutRepository.count() == 0) {
            log.info("Seeding default About section data...");
            About about = new About(
                "ABOUT",
                "Beyond the Code",
                Arrays.asList(
                    "I'm Muthukumaran, a passionate Full-Stack Developer focused on building impactful digital experiences with Spring Boot, React, and modern technologies.",
                    "My journey started with curiosity and grew into a mission to create solutions that solve real-world problems. From designing intuitive interfaces to building scalable backend systems, I enjoy turning ideas into functional products.",
                    "Beyond development, I'm deeply interested in AI, product building, freelancing, and continuous self-growth. I believe technology is not just about writing code - it's about creating meaningful experiences that make life better."
                ),
                "https://muthukumaran-portfolio.web.app"
            );
            aboutRepository.save(about);
        }
    }

    private void seedContactInfo() {
        if (contactInfoRepository.count() == 0) {
            log.info("Seeding default Contact Info data...");
            ContactInfo contactInfo = new ContactInfo(
                "https://www.instagram.com/m.muthukumaran_55",
                "https://www.linkedin.com/in/muthukumaranarc00",
                "muthukumaran.freelance@gmail.com",
                "https://wa.me/8610760407"
            );
            contactInfoRepository.save(contactInfo);
        }
    }

    private void seedServices() {
        if (serviceItemRepository.count() == 0) {
            log.info("Seeding default Service Plans...");

            // Business - Starter
            serviceItemRepository.save(new ServiceItem(
                "Business", "Starter", "₹1999", "+ Domain charges",
                "Clean landing page designed to showcase your business, service, or promotion effectively.",
                "Proceed", "Included in This Plan:",
                Arrays.asList(
                    "Basic Business Requirement Analysis",
                    "Fully Responsive Design",
                    "Single-Page Landing Website",
                    "Smooth Basic Animations",
                    "Image & Video Integration",
                    "Basic SEO Setup",
                    "Website Hosting",
                    "Domain Connection & Configuration"
                ), 1
            ));

            // Business - Professional
            serviceItemRepository.save(new ServiceItem(
                "Business", "Professional", "₹2999", "+ Domain charges",
                "Professional landing page with enhanced sections and conversion-focused design.",
                "Proceed", "Included in This Plan:",
                Arrays.asList(
                    "Best Business Requirement Analysis",
                    "Enhanced Responsive Design",
                    "Multi-Section Landing Website",
                    "Smooth Animations",
                    "Image & Video Integration",
                    "Custom Contact Form Integration",
                    "Enhanced SEO Setup",
                    "Website Hosting",
                    "Domain Connection & Configuration"
                ), 2
            ));

            // Business - Premium
            serviceItemRepository.save(new ServiceItem(
                "Business", "Premium", "₹3999", "+ Domain charges",
                "Premium custom landing page with advanced design, animations, and lead-generation features.",
                "Proceed", "Included in This Plan:",
                Arrays.asList(
                    "Advanced Business Requirement Analysis",
                    "Premium Responsive Design",
                    "Advanced Website Layout",
                    "Professional Animations",
                    "Image & Video Integration",
                    "Advanced Contact Form Integration",
                    "Advanced SEO Setup",
                    "Advanced Performance Optimization",
                    "Website Hosting",
                    "Domain Connection & Configuration"
                ), 3
            ));

            // Personal - Starter
            serviceItemRepository.save(new ServiceItem(
                "Personal", "Starter", "₹999", "+ Domain charges",
                "Clean portfolio website for showcasing your profile and projects.",
                "Proceed", "Included in This Plan:",
                Arrays.asList(
                    "Basic Portfolio Planning",
                    "Fully Responsive Design",
                    "Single-Page Portfolio Website",
                    "Smooth Basic Animations",
                    "Image & Video Integration",
                    "Basic Contact Section",
                    "Website Hosting",
                    "Domain Connection & Configuration"
                ), 4
            ));

            // Personal - Professional
            serviceItemRepository.save(new ServiceItem(
                "Personal", "Professional", "₹1499", "+ Domain charges",
                "Professional portfolio website with enhanced sections and customization.",
                "Proceed", "Included in This Plan:",
                Arrays.asList(
                    "Detailed Portfolio Planning",
                    "Enhanced Responsive Design",
                    "Multi-Section Portfolio Website",
                    "Smooth Animations",
                    "Image & Video Integration",
                    "Contact Form Integration",
                    "Website Hosting",
                    "Domain Connection & Configuration"
                ), 5
            ));

            // Personal - Premium
            serviceItemRepository.save(new ServiceItem(
                "Personal", "Premium", "₹1999", "+ Domain charges",
                "Premium custom portfolio with advanced design, animations, and branding.",
                "Proceed", "Included in This Plan:",
                Arrays.asList(
                    "Advanced Portfolio Strategy",
                    "Premium Responsive Design",
                    "Custom Portfolio Layout",
                    "Professional Animations",
                    "Image & Video Integration",
                    "Advanced Contact Form Integration",
                    "Website Hosting",
                    "Domain Connection & Configuration"
                ), 6
            ));

            // Custom - Landing Page
            serviceItemRepository.save(new ServiceItem(
                "Custom", "Landing Page", "Custom pricing", "",
                "Fully customized landing page built around your unique requirements and objectives.",
                "Proceed", "Choose this plan if:",
                Arrays.asList(
                    "Need features beyond the listed packages",
                    "more custom functionality or integrations",
                    "Want a completely personalized features",
                    "Before choosing this plan explore Build-in landing page plans"
                ), 7
            ));

            // Custom - Portfolio
            serviceItemRepository.save(new ServiceItem(
                "Custom", "Portfolio", "Custom pricing", "",
                "Premium custom portfolio with advanced design, animations, and branding.",
                "Proceed", "Included in This Plan:",
                Arrays.asList(
                    "Need features beyond the listed packages",
                    "more custom functionality or integrations",
                    "Want a completely personalized features",
                    "Before choosing this plan explore Build-in portfolio plans"
                ), 8
            ));
        }
    }
}
