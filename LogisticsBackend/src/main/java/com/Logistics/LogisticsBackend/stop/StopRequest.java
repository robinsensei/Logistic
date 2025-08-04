package com.Logistics.LogisticsBackend.stop;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class StopRequest {
    private String name;
    private String description;
}