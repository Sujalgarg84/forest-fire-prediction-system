package com.ffmcs.dto;

import lombok.Data;

@Data
public class PredictionRequest {
    private Double temperature;  // Celsius
    private Double humidity;     // Percentage
    private Double windSpeed;    // km/h
    private Double drynessLevel; // Custom index 1-10
}
