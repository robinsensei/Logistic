package com.Logistics.LogisticsBackend.route;

import java.util.List;

import org.springframework.stereotype.Service;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
@Service
@RequiredArgsConstructor
public class RouteService {

    private final RouteRepository routeRepository;

    public List<Route> getAllRoutes() {
        return routeRepository.findAll();
    }

    public Route getRouteById(Long routeId) {
        return routeRepository.findById(routeId)
                .orElseThrow(() -> new EntityNotFoundException("Route not found with id: " + routeId));
    }

    public Route createRoute(RouteRequest request) {

        routeRepository.findByName(request.getName()).ifPresent(r -> {
            throw new IllegalStateException("A route with the name '" + request.getName() + "' already exists.");
        });

        if (request.getCode() != null && !request.getCode().isBlank()) {
            routeRepository.findByCode(request.getCode()).ifPresent(r -> {
                throw new IllegalStateException("A route with the code '" + request.getCode() + "' already exists.");
            });
        }
        return routeRepository.save(
                Route.builder()
                        .name(request.getName())
                        .code(request.getCode())
        .description(request.getDescription())
                        .isActive(true)
                        .build()
        );
    }

    public Route updateRoute(Long routeId, RouteRequest request) {
        Route route = routeRepository.findById(routeId)
                .orElseThrow(() -> new EntityNotFoundException("Route not found with id: " + routeId));


        if (request.getName() != null) {
            route.setName(request.getName());
        }
        if (request.getCode() != null) {
            route.setCode(request.getCode());
        }
        if (request.getDescription() != null) {
            route.setDescription(request.getDescription());
        }

        return routeRepository.save(route);
    }

    public void deleteRoute(Long routeId) {
        if (!routeRepository.existsById(routeId)) {
            throw new EntityNotFoundException("Route not found with id: " + routeId);
        }
        routeRepository.deleteById(routeId);
    }

    public Route updateRouteActiveStatus(Long routeId, boolean isActive) {
        Route route = routeRepository.findById(routeId)
                .orElseThrow(() -> new EntityNotFoundException("Route not found with id: " + routeId));

        route.setActive(isActive);

        return routeRepository.save(route);
    }
}