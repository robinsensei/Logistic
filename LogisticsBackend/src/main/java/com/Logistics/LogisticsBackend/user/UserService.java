package com.Logistics.LogisticsBackend.user;

import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    public UserService(UserRepository userRepository, UserMapper userMapper) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
    }
    @Transactional
    public UserResponse approveClient(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User not found with id: " + userId));

        if (!Role.CLIENT.equals(user.getRole()) || !UserStatus.PENDING_VERIFICATION.equals(user.getStatus())) {

            String currentRole = user.getRole() != null ? user.getRole().name() : "null";
            String currentStatus = user.getStatus() != null ? user.getStatus().name() : "null";
            throw new IllegalStateException(
                "Only clients with PENDING_VERIFICATION status can be approved. " +
                "This user has role: " + currentRole + " and status: " + currentStatus
            );
        }

        user.setStatus(UserStatus.ACTIVE);
        user.setVerified(true);

        User savedUser = userRepository.save(user);

        return userMapper.toUserResponse(savedUser);
    }


    public List<UserResponse> getAdminAndStaff() {
        List<Role> rolesToFetch = List.of(Role.ADMIN, Role.STAFF, Role.DRIVER, Role.CONDUCTOR);

        List<User> users = userRepository.findByRoleIn(rolesToFetch);

        return users.stream()
                .map(userMapper::toUserResponse)
                .collect(Collectors.toList());
    }
    public List<UserResponse> getPendingClients() {
        List<User> pendingClients = userRepository.findByRoleAndStatus(Role.CLIENT, UserStatus.PENDING_VERIFICATION);
        return pendingClients.stream()
                .map(userMapper::toUserResponse)
                .collect(Collectors.toList());
    }
}