package com.muthu.Freelance.backend.controller;

import com.muthu.Freelance.backend.model.ServiceItem;
import com.muthu.Freelance.backend.repository.ServiceItemRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ServiceItemController {

    private final ServiceItemRepository serviceItemRepository;

    public ServiceItemController(ServiceItemRepository serviceItemRepository) {
        this.serviceItemRepository = serviceItemRepository;
    }

    @GetMapping("/services")
    public ResponseEntity<List<ServiceItem>> getAllServices() {
        List<ServiceItem> services = serviceItemRepository.findAllByOrderByDisplayOrderAsc();
        return ResponseEntity.ok(services);
    }

    @PostMapping("/admin/services")
    public ResponseEntity<?> createService(@RequestBody ServiceItem serviceItem) {
        if (serviceItem.getTitle() == null || serviceItem.getTitle().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Title is required"));
        }
        if (serviceItem.getCategory() == null || serviceItem.getCategory().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Category is required"));
        }

        if (serviceItem.getDisplayOrder() == null) {
            serviceItem.setDisplayOrder((int) serviceItemRepository.count() + 1);
        }

        ServiceItem saved = serviceItemRepository.save(serviceItem);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/admin/services/{id}")
    public ResponseEntity<?> updateService(@PathVariable String id, @RequestBody ServiceItem serviceItemDto) {
        return serviceItemRepository.findById(id)
                .map(existing -> {
                    existing.setCategory(serviceItemDto.getCategory());
                    existing.setTitle(serviceItemDto.getTitle());
                    existing.setPrice(serviceItemDto.getPrice());
                    existing.setSubtext(serviceItemDto.getSubtext());
                    existing.setDesc(serviceItemDto.getDesc());
                    existing.setButtonText(serviceItemDto.getButtonText());
                    existing.setFeaturesTitle(serviceItemDto.getFeaturesTitle());
                    existing.setFeatures(serviceItemDto.getFeatures());
                    existing.setDisplayOrder(serviceItemDto.getDisplayOrder());

                    ServiceItem saved = serviceItemRepository.save(existing);
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/admin/services/{id}")
    public ResponseEntity<?> deleteService(@PathVariable String id) {
        if (serviceItemRepository.existsById(id)) {
            serviceItemRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "Service deleted successfully"));
        }
        return ResponseEntity.notFound().build();
    }
}
