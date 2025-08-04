package com.Logistics.LogisticsBackend.route;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AddStopToRouteRequest {

    @NotNull(message = "Stop ID cannot be null")
    private Integer stopId;

    @NotNull(message = "Sequence number cannot be null")
    @Positive(message = "Sequence number must be positive")
    private Integer sequence;

    @NotNull(message = "Expected arrival time cannot be null")
    @Future(message = "Expected arrival time must be in the future")
    private LocalDateTime expectedArrivalTime;
}