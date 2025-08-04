package com.Logistics.LogisticsBackend.route;

import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-07-30T12:22:06+0800",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 24.0.1 (Oracle Corporation)"
)
@Component
public class RouteMapperImpl implements RouteMapper {

    @Override
    public RouteResponse toRouteResponse(Route route) {
        if ( route == null ) {
            return null;
        }

        RouteResponse.RouteResponseBuilder routeResponse = RouteResponse.builder();

        routeResponse.id( route.getId() );
        routeResponse.name( route.getName() );

        return routeResponse.build();
    }

    @Override
    public List<RouteResponse> toRouteResponseList(List<Route> routes) {
        if ( routes == null ) {
            return null;
        }

        List<RouteResponse> list = new ArrayList<RouteResponse>( routes.size() );
        for ( Route route : routes ) {
            list.add( toRouteResponse( route ) );
        }

        return list;
    }
}
