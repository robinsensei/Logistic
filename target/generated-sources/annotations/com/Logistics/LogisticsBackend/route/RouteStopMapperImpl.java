package com.Logistics.LogisticsBackend.route;

import com.Logistics.LogisticsBackend.stop.Stop;
import com.Logistics.LogisticsBackend.stop.StopResponse;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-07-30T12:22:07+0800",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 24.0.1 (Oracle Corporation)"
)
@Component
public class RouteStopMapperImpl implements RouteStopMapper {

    @Override
    public RouteStopResponse toRouteStopResponse(RouteStop routeStop) {
        if ( routeStop == null ) {
            return null;
        }

        RouteStopResponse.RouteStopResponseBuilder routeStopResponse = RouteStopResponse.builder();

        routeStopResponse.stop( toStopResponse( routeStop.getStop() ) );
        routeStopResponse.id( routeStop.getId() );
        routeStopResponse.stopOrder( routeStop.getStopOrder() );

        return routeStopResponse.build();
    }

    @Override
    public List<RouteStopResponse> toRouteStopResponseList(List<RouteStop> routeStops) {
        if ( routeStops == null ) {
            return null;
        }

        List<RouteStopResponse> list = new ArrayList<RouteStopResponse>( routeStops.size() );
        for ( RouteStop routeStop : routeStops ) {
            list.add( toRouteStopResponse( routeStop ) );
        }

        return list;
    }

    @Override
    public StopResponse toStopResponse(Stop stop) {
        if ( stop == null ) {
            return null;
        }

        StopResponse.StopResponseBuilder stopResponse = StopResponse.builder();

        if ( stop.getId() != null ) {
            stopResponse.id( stop.getId().longValue() );
        }
        stopResponse.name( stop.getName() );

        return stopResponse.build();
    }
}
