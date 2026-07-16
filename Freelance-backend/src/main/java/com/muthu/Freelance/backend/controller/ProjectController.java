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
    public ResponseEntity<List<Project>> getAllActiveProjects() {
        List<Project> projects = projectRepository.findByActiveTrueOrderByDisplayOrderAsc();
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/projects/{id}")
    public ResponseEntity<?> getProjectById(@PathVariable String id) {
        return projectRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/admin/projects")
    public ResponseEntity<List<Project>> getAllProjectsForAdmin() {
        List<Project> projects = projectRepository.findAllByOrderByDisplayOrderAsc();
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/admin/projects/{id}")
    public ResponseEntity<?> getAdminProject(@PathVariable String id) {
        return projectRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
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
        return projectRepository.findById(id)
                .map(existing -> {
                    existing.setTitle(clean(title));
                    existing.setDescription(clean(description));
                    existing.setSiteUrl(clean(siteUrl));
                    existing.setCodeUrl(clean(codeUrl));
                    existing.setDisplayOrder(displayOrder);
                    existing.setReadmeContent(clean(readmeContent));
                    existing.setActive(active);

                    try {
                        if (image != null && !image.isEmpty()) {
                            String base64Img = convertImageToPngBase64(image);
                            existing.setImage("enc:" + EncryptionUtil.encrypt(base64Img));
                        }
                    } catch (IOException e) {
                        return ResponseEntity.badRequest().body(Map.of("message", "Invalid image file"));
                    }

                    Map<String, String> errors = validateProject(existing);
                    if (!errors.isEmpty()) {
                        return ResponseEntity.badRequest().body(Map.of("errors", errors));
                    }

                    Project saved = projectRepository.save(existing);
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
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
        Project project = new Project();
        project.setTitle(clean(title));
        project.setDescription(clean(description));
        project.setSiteUrl(clean(siteUrl));
        project.setCodeUrl(clean(codeUrl));
        project.setDisplayOrder(displayOrder);
        project.setReadmeContent(clean(readmeContent));
        project.setActive(active);

        try {
            String base64Img = convertImageToPngBase64(image);
            project.setImage("enc:" + EncryptionUtil.encrypt(base64Img));
        } catch (IOException e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid image file"));
        }

        Map<String, String> errors = validateProject(project);
        if (!errors.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("errors", errors));
        }

        if (project.getDisplayOrder() == null) {
            project.setDisplayOrder((int) projectRepository.count() + 1);
        }

        Project saved = projectRepository.save(project);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @DeleteMapping("/admin/projects/{id}")
    public ResponseEntity<?> deleteProject(@PathVariable String id) {
        if (projectRepository.existsById(id)) {
            projectRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "Project deleted successfully"));
        }
        return ResponseEntity.notFound().build();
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
