package com.Logistics.LogisticsBackend.route;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RouteStopRequest {

    @NotNull(message = "Route ID cannot be null")
    private Long routeId;

    @NotNull(message = "Stop ID cannot be null")
    private Integer stopId;

    @Positive(message = "Stop order must be a positive number")
    private int stopOrder;
}