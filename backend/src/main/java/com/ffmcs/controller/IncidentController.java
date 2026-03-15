package com.ffmcs.controller;

import com.ffmcs.dto.IncidentRequest;
import com.ffmcs.entity.Incident;
import com.ffmcs.entity.IncidentStatus;
import com.ffmcs.entity.IncidentUpdate;
import com.ffmcs.service.IncidentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/incidents")
public class IncidentController {

    @Autowired
    private IncidentService incidentService;

    @PostMapping
    @PreAuthorize("hasAnyRole('USER', 'OFFICER', 'ADMIN')")
    public ResponseEntity<Incident> reportIncident(@ModelAttribute IncidentRequest request, Authentication authentication) {
        String username = authentication.getName();
        Incident incident = incidentService.reportIncident(request, username);
        return ResponseEntity.ok(incident);
    }

    @GetMapping
    public ResponseEntity<List<Incident>> getAllIncidents() {
        return ResponseEntity.ok(incidentService.getAllIncidents());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Incident> getIncidentById(@PathVariable("id") Long id) {
        return ResponseEntity.ok(incidentService.getIncidentById(id));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    public ResponseEntity<Incident> updateStatus(
            @PathVariable("id") Long id,
            @RequestBody Map<String, String> payload,
            Authentication authentication) {

        IncidentStatus status = IncidentStatus.valueOf(payload.get("status"));
        String remark = payload.get("remark");
        Incident updated = incidentService.updateIncidentStatus(id, status, remark, authentication.getName());
        return ResponseEntity.ok(updated);
    }

    @PutMapping("/{id}/assign/{officerId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Incident> assignOfficer(
            @PathVariable("id") Long id,
            @PathVariable("officerId") Long officerId) {
        return ResponseEntity.ok(incidentService.assignOfficer(id, officerId));
    }

    @GetMapping("/{id}/updates")
    public ResponseEntity<List<IncidentUpdate>> getUpdates(@PathVariable("id") Long id) {
        return ResponseEntity.ok(incidentService.getIncidentUpdates(id));
    }
}