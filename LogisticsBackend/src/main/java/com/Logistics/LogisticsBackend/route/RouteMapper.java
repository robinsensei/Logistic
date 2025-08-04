package com.Logistics.LogisticsBackend.route;

import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface RouteMapper {
    RouteResponse toRouteResponse(Route route);
    List<RouteResponse> toRouteResponseList(List<Route> routes);
}