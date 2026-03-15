package com.ffmcs.dto;

import lombok.Data;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Data
public class SignupRequest {
    @NotBlank
    private String fullName;

    @NotBlank
    @Email
    private String email;

    @NotBlank
    private String password;

    private String phone;
    
    // Optional role for creating officers by admin. 
    // If null, defaults to USER in the controller.
    private String role;
}
