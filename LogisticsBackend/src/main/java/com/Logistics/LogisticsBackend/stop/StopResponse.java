// D:/JAVA/LogisticsBackend/LogisticsBackend/src/main/java/com/Logistics/LogisticsBackend/stop/StopResponse.java
package com.Logistics.LogisticsBackend.stop;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StopResponse {
    private Long id;
    private String name;
    private String location;
}