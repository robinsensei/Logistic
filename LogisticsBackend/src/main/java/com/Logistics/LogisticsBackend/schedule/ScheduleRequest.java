package com.Logistics.LogisticsBackend.schedule;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScheduleRequest {

    @NotNull(message = "Bus ID cannot be null")
    private Long busId;

    @NotNull(message = "Route ID cannot be null")
    private Long routeId;

    @NotNull(message = "Driver ID cannot be null")
    private Integer driverId;

    @NotNull(message = "Conductor ID cannot be null")
    private Integer conductorId;

    @NotNull(message = "Start time cannot be null")
    @Future(message = "Start time must be in the future")
    private LocalDateTime startTime;

    @NotNull(message = "End time cannot be null")
    @Future(message = "End time must be in the future")
    private LocalDateTime endTime;
}