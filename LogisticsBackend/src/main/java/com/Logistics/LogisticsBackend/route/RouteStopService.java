package com.Logistics.LogisticsBackend.route;

import com.Logistics.LogisticsBackend.stop.Stop;
import com.Logistics.LogisticsBackend.stop.StopRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RouteStopService {

    private final RouteStopRepository routeStopRepository;
    private final RouteRepository routeRepository;
    private final StopRepository stopRepository;
    private final RouteStopMapper routeStopMapper;

    @Transactional
    public RouteStopResponse createRouteStop(RouteStopRequest request) {

        Route route = routeRepository.findById(request.getRouteId())
                .orElseThrow(() -> new EntityNotFoundException("Route not found with id: " + request.getRouteId()));

        Stop stop = stopRepository.findById(request.getStopId())
                .orElseThrow(() -> new EntityNotFoundException("Stop not found with id: " + request.getStopId()));


        if (routeStopRepository.existsByRouteAndStop(route, stop)) {
            throw new IllegalStateException("This stop is already assigned to this route.");
        }


        RouteStop newRouteStop = RouteStop.builder()
                .route(route)
                .stop(stop)
                .stopOrder(request.getStopOrder())
                .build();

        RouteStop savedRouteStop = routeStopRepository.save(newRouteStop);


        return routeStopMapper.toRouteStopResponse(savedRouteStop);
    }

    public List<RouteStopResponse> getAllRouteStops() {
        List<RouteStop> routeStops = routeStopRepository.findAll();
        return routeStopMapper.toRouteStopResponseList(routeStops);
    }
}