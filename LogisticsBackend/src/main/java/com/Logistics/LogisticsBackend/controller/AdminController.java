package com.Logistics.LogisticsBackend.controller;

import com.Logistics.LogisticsBackend.auth.AuthenticationService;
import com.Logistics.LogisticsBackend.auth.RegisterRequest;
import com.Logistics.LogisticsBackend.user.User;
import com.Logistics.LogisticsBackend.user.UserResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AuthenticationService service;

    @PostMapping("/create-user")
    public ResponseEntity<UserResponse> createUser(@RequestBody RegisterRequest request) {

        User createdUser = service.createUserByAdmin(request);

        UserResponse responseDto = UserResponse.builder()
                .id(createdUser.getId())
                .firstname(createdUser.getFirstname())
                .lastname(createdUser.getLastname())
                .email(createdUser.getEmail())
                .role(createdUser.getRole())
                .contactNumber(createdUser.getContactNumber())
                .employeeId(createdUser.getEmployeeId())
                .licenseNumber(createdUser.getLicenseNumber())
                .licenseExpiry(createdUser.getLicenseExpiry())

                .verified(createdUser.isVerified())
                .status(createdUser.getStatus())
                .createdAt(createdUser.getCreatedAt())
                .updatedAt(createdUser.getUpdatedAt())
                .build();

        return ResponseEntity.status(HttpStatus.CREATED).body(responseDto);
    }
}