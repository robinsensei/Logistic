package com.Logistics.LogisticsBackend.bus;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class BusRequest {
    @NotEmpty(message = "Plate number cannot be empty.")
    @Pattern(regexp = "^[A-Z]{3}-\\d{3,4}$", message = "Plate number must be in the format ABC-123 or ABC-1234.")
    private String plateNumber;

    @NotEmpty(message = "Model cannot be empty.")
    @Size(min = 2, max = 150, message = "Model must be between 2 and 50 characters.")
    private String model;

    @Min(value = 10, message = "Capacity must be at least 10.")
    private int capacity;

    @NotNull(message = "Bus status cannot be null.")
    private BusStatus status;
}