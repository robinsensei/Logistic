package com.Logistics.LogisticsBackend.controller;

import com.Logistics.LogisticsBackend.route.RouteMapper;
import com.Logistics.LogisticsBackend.route.RouteResponse;
import com.Logistics.LogisticsBackend.route.Route;
import com.Logistics.LogisticsBackend.route.RouteRequest;
import com.Logistics.LogisticsBackend.route.RouteService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/routes")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class RouteController {

    private final RouteService routeService;
    private final RouteMapper routeMapper;

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping("/{routeId}")
    public ResponseEntity<RouteResponse> getRouteById(@PathVariable Long routeId) {
        Route route = routeService.getRouteById(routeId);
        return ResponseEntity.ok(routeMapper.toRouteResponse(route));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping
    public ResponseEntity<List<RouteResponse>> getAllRoutes() {
        List<Route> routes = routeService.getAllRoutes();
        return ResponseEntity.ok(routeMapper.toRouteResponseList(routes));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @PostMapping
    public ResponseEntity<RouteResponse> createRoute(@RequestBody RouteRequest request) {

        Route savedRoute = routeService.createRoute(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(routeMapper.toRouteResponse(savedRoute));
    }
    

    @PreAuthorize("hasAuthority('ADMIN')")
    @PutMapping("/{routeId}")
    public ResponseEntity<RouteResponse> updateRoute(@PathVariable Long routeId, @RequestBody RouteRequest request) {
        Route updatedRoute = routeService.updateRoute(routeId, request);
        return ResponseEntity.ok(routeMapper.toRouteResponse(updatedRoute));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @DeleteMapping("/{routeId}")
    public ResponseEntity<Void> deleteRoute(@PathVariable Long routeId) {
        routeService.deleteRoute(routeId);
        return ResponseEntity.noContent().build();
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @PatchMapping("/{routeId}/active")
    public ResponseEntity<RouteResponse> updateRouteActiveStatus(@PathVariable Long routeId, @RequestParam boolean isActive) {
        Route updatedRoute = routeService.updateRouteActiveStatus(routeId, isActive);
        return ResponseEntity.ok(routeMapper.toRouteResponse(updatedRoute));
    }
}