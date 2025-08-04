package com.Logistics.LogisticsBackend.schedule.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class BusSummaryResponse {
    private Long id;
    private String plateNumber;
}