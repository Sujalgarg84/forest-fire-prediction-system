package com.ffmcs.dto;

import com.ffmcs.entity.Severity;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class IncidentRequest {
    private String title;
    private String description;
    private String locationName;
    private Double latitude;
    private Double longitude;
    private Severity severity;
    private MultipartFile image;
}
