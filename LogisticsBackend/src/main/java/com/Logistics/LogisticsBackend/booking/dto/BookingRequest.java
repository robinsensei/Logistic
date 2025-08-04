package com.Logistics.LogisticsBackend.booking.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class BookingRequest {

    @NotNull
    private Integer clientId;

    @NotNull
    private Long scheduleId;
}