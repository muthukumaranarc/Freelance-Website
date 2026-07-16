package com.muthu.Freelance.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import com.muthu.Freelance.backend.config.EncryptionUtil;

import java.util.regex.Pattern;

@Document(collection = "projects")
public class Project {

    private static final Pattern ABSOLUTE_URL_PATTERN = Pattern.compile("^[a-zA-Z][a-zA-Z\\d+\\-.]*:.*$");

    @Id
    private String id;
    private String title;
    private String description;
    private String image;
    private String siteUrl;
    private String codeUrl;
    private Integer displayOrder;
    private String readmeContent;
    private boolean active;

    public Project() {
        this.active = true;
    }

    public Project(String title, String description, String image, String siteUrl, String codeUrl) {
        this.title = title;
        this.description = description;
        this.image = image;
        this.siteUrl = siteUrl;
        this.codeUrl = codeUrl;
        this.active = true;
    }

    // Getters and Setters

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getImage() {
        if (image == null || image.isBlank()) {
            return image;
        }
        String decryptedImage = image;
        if (image.startsWith("enc:")) {
            try {
                decryptedImage = EncryptionUtil.decrypt(image.substring(4));
            } catch (Exception e) {
                // Keep encrypted image if decryption fails
            }
        }
        if (decryptedImage.startsWith("data:image/") || decryptedImage.startsWith("/") || ABSOLUTE_URL_PATTERN.matcher(decryptedImage).matches()) {
            return decryptedImage;
        }
        return "data:image/png;base64," + decryptedImage;
    }

    @JsonIgnore
    public String getStoredImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public String getSiteUrl() {
        return siteUrl;
    }

    public void setSiteUrl(String siteUrl) {
        this.siteUrl = siteUrl;
    }

    public String getCodeUrl() {
        return codeUrl;
    }

    public void setCodeUrl(String codeUrl) {
        this.codeUrl = codeUrl;
    }

    public Integer getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }

    public String getReadmeContent() {
        return readmeContent;
    }

    public void setReadmeContent(String readmeContent) {
        this.readmeContent = readmeContent;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}
