package com.Logistics.LogisticsBackend.schedule.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class RouteSummaryResponse {
    private Long id;
    private String name;
    private String code;
}