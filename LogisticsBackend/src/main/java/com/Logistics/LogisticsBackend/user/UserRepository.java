package com.Logistics.LogisticsBackend.user;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer> {

    Optional<User> findByEmail(String email);

    Optional<User> findByEmployeeId(String employeeId);

    List<User> findByRoleIn(Collection<Role> roles);

    List<User> findByRoleAndStatus(Role role, UserStatus status);
}