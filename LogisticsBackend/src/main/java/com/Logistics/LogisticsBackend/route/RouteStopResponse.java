// D:/JAVA/LogisticsBackend/LogisticsBackend/src/main/java/com/Logistics/LogisticsBackend/route/RouteStopResponse.java
package com.Logistics.LogisticsBackend.route;

import com.Logistics.LogisticsBackend.stop.StopResponse;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RouteStopResponse {
    private Long id;
    private int stopOrder;
    private StopResponse stop;
}