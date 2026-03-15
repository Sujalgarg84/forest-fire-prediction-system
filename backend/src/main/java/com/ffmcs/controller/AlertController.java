package com.ffmcs.controller;

import com.ffmcs.entity.Alert;
import com.ffmcs.repository.AlertRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/alerts")
public class AlertController {

    @Autowired
    private AlertRepository alertRepository;

    @GetMapping
    public ResponseEntity<List<Alert>> getRecentAlerts() {
        return ResponseEntity.ok(alertRepository.findTop10ByOrderByCreatedAtDesc());
    }
}
