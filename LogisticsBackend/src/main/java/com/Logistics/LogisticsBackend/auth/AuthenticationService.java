package com.Logistics.LogisticsBackend.auth;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.Logistics.LogisticsBackend.security.JwtService;
import com.Logistics.LogisticsBackend.user.Role;
import com.Logistics.LogisticsBackend.user.User;
import com.Logistics.LogisticsBackend.user.UserRepository;
import com.Logistics.LogisticsBackend.user.UserStatus;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final ClientMapper clientMapper;
    public ClientResponse registerClient(ClientRegisterRequest request) {

        repository.findByEmail(request.getEmail()).ifPresent(user -> {
            throw new IllegalStateException("Error: Email is already in use!");
        });


        String uniqueQrCode = UUID.randomUUID().toString();


        var user = User.builder()
                .firstname(request.getFirstname())
                .lastname(request.getLastname())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.CLIENT)
                .contactNumber(request.getContactNumber())
                .idType(request.getIdType())
                .idNumber(request.getIdNumber())

                .verified(false)
                .status(UserStatus.PENDING_VERIFICATION)
                .qrCodeValue(uniqueQrCode)
                .qrIssuedAt(LocalDateTime.now())
                .build();

        User savedUser = repository.save(user);

        return clientMapper.toClientResponse(savedUser);
    }


    public User createUserByAdmin(RegisterRequest request) {

        repository.findByEmail(request.getEmail()).ifPresent(user -> {
            throw new IllegalStateException("Error: Email is already in use!");
        });


        if (request.getEmployeeId() != null && !request.getEmployeeId().isBlank()) {
            repository.findByEmployeeId(request.getEmployeeId()).ifPresent(user -> {
                throw new IllegalStateException("Error: Employee ID is already in use!");
            });
        }


        var user = User.builder()
                .firstname(request.getFirstname())
                .lastname(request.getLastname())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .contactNumber(request.getContactNumber())
                .employeeId(request.getEmployeeId())
                .licenseNumber(request.getLicenseNumber())
                .licenseExpiry(request.getLicenseExpiry())


                .verified(false)
                .status(UserStatus.PENDING_VERIFICATION)
                .build();

        return repository.save(user);
    }

    public AuthenticationResponse authenticate(AuthenticationRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        var user = repository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalStateException("User not found after authentication. This should not happen."));

        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .roles(List.of(user.getRole().name()))
                .firstname(user.getFirstname())
                .build();
    }
}