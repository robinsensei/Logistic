package com.Logistics.LogisticsBackend.user;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserResponse {
    private Integer id;
    private String firstname;
    private String lastname;
    private String email;
    private Role role;
    private String contactNumber;
    private String employeeId;
    private String licenseNumber;
    private LocalDate licenseExpiry;

    // --- Client-Specific Fields for Verification ---
    private String idType;
    private String idNumber;
    private String idImageUrl;

    private boolean verified;
    private UserStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}