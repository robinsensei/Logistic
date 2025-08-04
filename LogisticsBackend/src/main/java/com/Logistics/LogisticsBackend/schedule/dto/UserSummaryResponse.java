package com.Logistics.LogisticsBackend.schedule.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserSummaryResponse {
    private Integer id;
    private String firstName;
    private String lastName;
}