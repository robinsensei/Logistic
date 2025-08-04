package com.Logistics.LogisticsBackend.schedule.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Builder
public class ScheduleResponse {
    private Long id;
    private RouteSummaryResponse route;
    private BusSummaryResponse bus;
    private UserSummaryResponse driver;
    private UserSummaryResponse conductor;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private boolean isActive;
    private LocalDateTime createdAt;
}