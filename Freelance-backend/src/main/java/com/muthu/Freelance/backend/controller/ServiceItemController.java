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
    public ResponseEntity<?> getAllServices() {
        return disabled();
    }

    @PostMapping("/admin/services")
    public ResponseEntity<?> createService(@RequestBody ServiceItem serviceItem) {
        return disabled();
    }

    @PutMapping("/admin/services/{id}")
    public ResponseEntity<?> updateService(@PathVariable String id, @RequestBody ServiceItem serviceItemDto) {
        return disabled();
    }

    @DeleteMapping("/admin/services/{id}")
    public ResponseEntity<?> deleteService(@PathVariable String id) {
        return disabled();
    }

    private ResponseEntity<?> disabled() {
        return ResponseEntity.status(HttpStatus.GONE)
                .body(Map.of("message", "Backend content data is disabled"));
    }
}
