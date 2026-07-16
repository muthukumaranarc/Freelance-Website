package com.muthu.Freelance.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Document(collection = "services")
public class ServiceItem {

    @Id
    private String id;
    private String category; // "Business", "Personal", "Custom"
    private String title;
    private String price;
    private String subtext;
    private String desc;
    private String buttonText;
    private String featuresTitle;
    private List<String> features;
    private Integer displayOrder;

    public ServiceItem() {
    }

    public ServiceItem(String category, String title, String price, String subtext, String desc,
                       String buttonText, String featuresTitle, List<String> features, Integer displayOrder) {
        this.category = category;
        this.title = title;
        this.price = price;
        this.subtext = subtext;
        this.desc = desc;
        this.buttonText = buttonText;
        this.featuresTitle = featuresTitle;
        this.features = features;
        this.displayOrder = displayOrder;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getPrice() {
        return price;
    }

    public void setPrice(String price) {
        this.price = price;
    }

    public String getSubtext() {
        return subtext;
    }

    public void setSubtext(String subtext) {
        this.subtext = subtext;
    }

    public String getDesc() {
        return desc;
    }

    public void setDesc(String desc) {
        this.desc = desc;
    }

    public String getButtonText() {
        return buttonText;
    }

    public void setButtonText(String buttonText) {
        this.buttonText = buttonText;
    }

    public String getFeaturesTitle() {
        return featuresTitle;
    }

    public void setFeaturesTitle(String featuresTitle) {
        this.featuresTitle = featuresTitle;
    }

    public List<String> getFeatures() {
        return features;
    }

    public void setFeatures(List<String> features) {
        this.features = features;
    }

    public Integer getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(Integer displayOrder) {
        this.displayOrder = displayOrder;
    }
}
