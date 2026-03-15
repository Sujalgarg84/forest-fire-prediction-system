package com.ffmcs.controller;

import com.ffmcs.dto.PredictionRequest;
import com.ffmcs.dto.PredictionResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/prediction")
public class PredictionController {

    @PostMapping("/predict")
    public ResponseEntity<PredictionResponse> predictRisk(@RequestBody PredictionRequest request) {
        // Simple rule-based prediction for BTech major project explanation
        // Can be later swapped out with an ML model calling a Python microservice
        double score = 0;

        // Temperature Factor
        if (request.getTemperature() > 35) score += 3;
        else if (request.getTemperature() > 25) score += 2;
        else score += 1;

        // Humidity Factor (Lower is worse)
        if (request.getHumidity() < 30) score += 3;
        else if (request.getHumidity() < 50) score += 2;
        else score += 1;

        // Wind Speed Factor
        if (request.getWindSpeed() > 20) score += 2;
        else if (request.getWindSpeed() > 10) score += 1;

        // Dryness Level (1-10)
        if (request.getDrynessLevel() > 8) score += 3;
        else if (request.getDrynessLevel() > 5) score += 2;
        else score += 1;

        String riskLevel;
        String message;

        if (score >= 9) {
            riskLevel = "HIGH";
            message = "Danger: High risk of forest fire. Take immediate preventive actions.";
        } else if (score >= 6) {
            riskLevel = "MEDIUM";
            message = "Warning: Moderate risk. Monitor the area periodically.";
        } else {
            riskLevel = "LOW";
            message = "Safe: Conditions are currently unfavorable for fires.";
        }

        return ResponseEntity.ok(new PredictionResponse(riskLevel, message));
    }
}
