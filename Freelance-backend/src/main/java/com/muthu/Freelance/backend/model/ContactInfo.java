package com.muthu.Freelance.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "contact_info")
public class ContactInfo {

    @Id
    private String id;
    private String instagramUrl;
    private String linkedinUrl;
    private String emailAddress;
    private String whatsappUrl;

    public ContactInfo() {
    }

    public ContactInfo(String instagramUrl, String linkedinUrl, String emailAddress, String whatsappUrl) {
        this.instagramUrl = instagramUrl;
        this.linkedinUrl = linkedinUrl;
        this.emailAddress = emailAddress;
        this.whatsappUrl = whatsappUrl;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getInstagramUrl() {
        return instagramUrl;
    }

    public void setInstagramUrl(String instagramUrl) {
        this.instagramUrl = instagramUrl;
    }

    public String getLinkedinUrl() {
        return linkedinUrl;
    }

    public void setLinkedinUrl(String linkedinUrl) {
        this.linkedinUrl = linkedinUrl;
    }

    public String getEmailAddress() {
        return emailAddress;
    }

    public void setEmailAddress(String emailAddress) {
        this.emailAddress = emailAddress;
    }

    public String getWhatsappUrl() {
        return whatsappUrl;
    }

    public void setWhatsappUrl(String whatsappUrl) {
        this.whatsappUrl = whatsappUrl;
    }
}
