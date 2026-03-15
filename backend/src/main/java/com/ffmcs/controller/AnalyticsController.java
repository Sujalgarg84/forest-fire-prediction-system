package com.ffmcs.controller;

import com.ffmcs.entity.Incident;
import com.ffmcs.entity.IncidentStatus;
import com.ffmcs.repository.IncidentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @Autowired
    private IncidentRepository incidentRepository;

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getSummary() {
        List<Incident> allIncidents = incidentRepository.findAll();

        long totalIncidents = allIncidents.size();
        
        Map<String, Long> severityCounts = allIncidents.stream()
                .collect(Collectors.groupingBy(i -> i.getSeverity().name(), Collectors.counting()));

        Map<String, Long> statusCounts = allIncidents.stream()
                .collect(Collectors.groupingBy(i -> i.getStatus().name(), Collectors.counting()));

        long activeFires = allIncidents.stream()
                .filter(i -> i.getStatus() == IncidentStatus.REPORTED || i.getStatus() == IncidentStatus.IN_PROGRESS)
                .count();

        Map<String, Object> response = new HashMap<>();
        response.put("totalIncidents", totalIncidents);
        response.put("severityCounts", severityCounts);
        response.put("statusCounts", statusCounts);
        response.put("activeFires", activeFires);

        return ResponseEntity.ok(response);
    }
}
