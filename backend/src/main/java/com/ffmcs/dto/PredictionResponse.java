package com.ffmcs.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class PredictionResponse {
    private String riskLevel; // LOW, MEDIUM, HIGH
    private String message;
}
