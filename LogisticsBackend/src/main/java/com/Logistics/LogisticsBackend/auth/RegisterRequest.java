package com.Logistics.LogisticsBackend.auth;

import com.Logistics.LogisticsBackend.user.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {

    private String firstname;
    private String lastname;
    private String email;
    private String password;
    private Role role;

    private String contactNumber;
    private String employeeId;
    private String licenseNumber;
    private LocalDate licenseExpiry;

}