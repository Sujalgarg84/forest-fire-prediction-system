package com.ffmcs.service;

import com.ffmcs.dto.IncidentRequest;
import com.ffmcs.entity.*;
import com.ffmcs.repository.AlertRepository;
import com.ffmcs.repository.IncidentRepository;
import com.ffmcs.repository.IncidentUpdateRepository;
import com.ffmcs.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class IncidentService {

    @Autowired
    private IncidentRepository incidentRepository;

    @Autowired
    private IncidentUpdateRepository updateRepository;

    @Autowired
    private AlertRepository alertRepository;
    
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FileUploadService fileUploadService;

    public Incident reportIncident(IncidentRequest request, String userEmail) {
        User reporter = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String imageUrl = null;
        if (request.getImage() != null && !request.getImage().isEmpty()) {
            imageUrl = fileUploadService.storeFile(request.getImage());
        }

        Incident incident = Incident.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .locationName(request.getLocationName())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .severity(request.getSeverity())
                .status(IncidentStatus.REPORTED)
                .imageUrl(imageUrl)
                .reportedBy(reporter)
                .build();

        Incident savedIncident = incidentRepository.save(incident);

        // Record initial update
        IncidentUpdate initialUpdate = IncidentUpdate.builder()
                .incident(savedIncident)
                .updatedBy(reporter)
                .remark("Incident reported")
                .status(IncidentStatus.REPORTED)
                .build();
        updateRepository.save(initialUpdate);

        // Generate Alert if high severity
        if (savedIncident.getSeverity() == Severity.HIGH) {
            Alert alert = Alert.builder()
                .incident(savedIncident)
                .message("High severity fire reported at " + savedIncident.getLocationName() + " (" + savedIncident.getTitle() + ")")
                .alertType("HIGH_SEVERITY_FIRE")
                .build();
            alertRepository.save(alert);
        }

        return savedIncident;
    }

    public List<Incident> getAllIncidents() {
        return incidentRepository.findAllOrderByCreatedAtDesc();
    }

    public Incident getIncidentById(Long id) {
        return incidentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Incident not found"));
    }

    public Incident updateIncidentStatus(Long id, IncidentStatus newStatus, String remark, String currentUsername) {
        Incident incident = getIncidentById(id);
        User user = userRepository.findByEmail(currentUsername).orElseThrow();

        incident.setStatus(newStatus);
        Incident updatedIncident = incidentRepository.save(incident);

        IncidentUpdate update = IncidentUpdate.builder()
                .incident(updatedIncident)
                .updatedBy(user)
                .remark(remark)
                .status(newStatus)
                .build();
        updateRepository.save(update);

        return updatedIncident;
    }

    public Incident assignOfficer(Long incidentId, Long officerId) {
        Incident incident = getIncidentById(incidentId);
        User officer = userRepository.findById(officerId)
                .orElseThrow(() -> new RuntimeException("Officer not found"));
        
        if (officer.getRole() != Role.ROLE_OFFICER && officer.getRole() != Role.ROLE_ADMIN) {
            throw new RuntimeException("User is not an officer");
        }

        incident.setAssignedOfficer(officer);
        return incidentRepository.save(incident);
    }
    
    public List<IncidentUpdate> getIncidentUpdates(Long incidentId) {
        return updateRepository.findByIncidentIdOrderByUpdatedAtDesc(incidentId);
    }
}
