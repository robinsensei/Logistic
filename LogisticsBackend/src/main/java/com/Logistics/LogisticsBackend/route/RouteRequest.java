package com.Logistics.LogisticsBackend.route;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RouteRequest {

    private String name;
    private String code;

    private String description;

    private boolean isActive;

}