package com.Logistics.LogisticsBackend.auth;

import com.Logistics.LogisticsBackend.user.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ClientResponse {
    private Integer id;
    private String firstname;
    private String lastname;
    private String email;
    private Role role;
    private String token;
}