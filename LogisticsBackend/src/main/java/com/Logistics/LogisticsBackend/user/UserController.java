package com.Logistics.LogisticsBackend.user;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }
    @PutMapping("/{id}/approve")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<UserResponse> approveClient(@PathVariable("id") Integer userId) {
        UserResponse updatedUser = userService.approveClient(userId);
        return ResponseEntity.ok(updatedUser);
    }

    @GetMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<List<UserResponse>> getAdminAndStaff() {
        List<UserResponse> users = userService.getAdminAndStaff();
        return ResponseEntity.ok(users);
    }

    @GetMapping("/clients/pending")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<List<UserResponse>> getPendingClients() {
        List<UserResponse> pendingClients = userService.getPendingClients();
        return ResponseEntity.ok(pendingClients);
    }
}