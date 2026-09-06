package com.muthu.Freelance.backend.controller;

import com.muthu.Freelance.backend.model.Project;
import com.muthu.Freelance.backend.repository.ProjectRepository;
import com.muthu.Freelance.backend.config.EncryptionUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Base64;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ProjectController {

    private final ProjectRepository projectRepository;

    public ProjectController(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    @GetMapping("/projects")
    public ResponseEntity<?> getAllActiveProjects() {
        return disabled();
    }

    @GetMapping("/projects/{id}")
    public ResponseEntity<?> getProjectById(@PathVariable String id) {
        return disabled();
    }

    @GetMapping("/admin/projects")
    public ResponseEntity<?> getAllProjectsForAdmin() {
        return disabled();
    }

    @GetMapping("/admin/projects/{id}")
    public ResponseEntity<?> getAdminProject(@PathVariable String id) {
        return disabled();
    }

    @PutMapping("/admin/projects/{id}")
    public ResponseEntity<?> updateProject(
            @PathVariable String id,
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam(required = false) MultipartFile image,
            @RequestParam String siteUrl,
            @RequestParam String codeUrl,
            @RequestParam(required = false) Integer displayOrder,
            @RequestParam(required = false) String readmeContent,
            @RequestParam(defaultValue = "true") boolean active
    ) {
        return disabled();
    }

    @PostMapping("/admin/projects")
    public ResponseEntity<?> createProject(
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam MultipartFile image,
            @RequestParam String siteUrl,
            @RequestParam String codeUrl,
            @RequestParam(required = false) Integer displayOrder,
            @RequestParam(required = false) String readmeContent,
            @RequestParam(defaultValue = "true") boolean active
    ) {
        return disabled();
    }

    @DeleteMapping("/admin/projects/{id}")
    public ResponseEntity<?> deleteProject(@PathVariable String id) {
        return disabled();
    }

    private ResponseEntity<?> disabled() {
        return ResponseEntity.status(HttpStatus.GONE)
                .body(Map.of("message", "Backend content data is disabled"));
    }

    private Map<String, String> validateProject(Project project) {
        Map<String, String> errors = new java.util.LinkedHashMap<>();

        if (isBlank(project.getTitle())) {
            errors.put("title", "Title is required");
        }
        if (isBlank(project.getDescription())) {
            errors.put("description", "Description is required");
        }
        if (isBlank(project.getStoredImage())) {
            errors.put("image", "Image is required");
        }
        if (isBlank(project.getSiteUrl())) {
            errors.put("siteUrl", "Site link is required");
        }
        if (isBlank(project.getCodeUrl())) {
            errors.put("codeUrl", "Code link is required");
        }

        return errors;
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }

    private String clean(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private String convertImageToPngBase64(MultipartFile image) throws IOException {
        if (image == null || image.isEmpty()) {
            return null;
        }

        BufferedImage bufferedImage = ImageIO.read(image.getInputStream());
        if (bufferedImage == null) {
            throw new IOException("Unsupported image format");
        }

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        ImageIO.write(bufferedImage, "png", outputStream);
        return Base64.getEncoder().encodeToString(outputStream.toByteArray());
    }
}
