package com.Logistics.LogisticsBackend.route;

import com.Logistics.LogisticsBackend.stop.Stop;
import com.Logistics.LogisticsBackend.stop.StopResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface RouteStopMapper {

    @Mapping(source = "stop", target = "stop")
    RouteStopResponse toRouteStopResponse(RouteStop routeStop);
    List<RouteStopResponse> toRouteStopResponseList(List<RouteStop> routeStops);
    StopResponse toStopResponse(Stop stop);
}