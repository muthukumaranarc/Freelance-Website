package com.muthu.Freelance.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Document(collection = "about")
public class About {

    @Id
    private String id;
    private String label;
    private String title;
    private List<String> paragraphs;
    private String portfolioLink;

    public About() {
    }

    public About(String label, String title, List<String> paragraphs, String portfolioLink) {
        this.label = label;
        this.title = title;
        this.paragraphs = paragraphs;
        this.portfolioLink = portfolioLink;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public List<String> getParagraphs() {
        return paragraphs;
    }

    public void setParagraphs(List<String> paragraphs) {
        this.paragraphs = paragraphs;
    }

    public String getPortfolioLink() {
        return portfolioLink;
    }

    public void setPortfolioLink(String portfolioLink) {
        this.portfolioLink = portfolioLink;
    }
}
