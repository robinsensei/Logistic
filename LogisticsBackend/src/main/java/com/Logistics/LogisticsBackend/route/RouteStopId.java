package com.Logistics.LogisticsBackend.route;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.Serializable;
import java.util.List;
import java.util.Objects;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Embeddable
public class RouteStopId implements Serializable {

    @Column(name = "route_id")
    private Integer routeId;

    @Column(name = "stop_id")
    private Integer stopId;
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        RouteStopId that = (RouteStopId) o;
        return Objects.equals(routeId, that.routeId) && Objects.equals(stopId, that.stopId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(routeId, stopId);
    }

    @RestController
    @RequestMapping("/api/v1/routestops")
    @RequiredArgsConstructor
    public static class RouteStopController {

        private final RouteStopService routeStopService;

        @PostMapping
        public ResponseEntity<RouteStopResponse> createRouteStop(@Valid @RequestBody RouteStopRequest request) {
            RouteStopResponse response = routeStopService.createRouteStop(request);
            return new ResponseEntity<>(response, HttpStatus.CREATED);
        }

        @GetMapping
        public ResponseEntity<List<RouteStopResponse>> getAllRouteStops() {
            List<RouteStopResponse> responses = routeStopService.getAllRouteStops();
            return ResponseEntity.ok(responses);
        }
    }
}