package com.Logistics.LogisticsBackend.stop;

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
public class StopMapperImpl implements StopMapper {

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

    @Override
    public List<StopResponse> toStopResponseList(List<Stop> stops) {
        if ( stops == null ) {
            return null;
        }

        List<StopResponse> list = new ArrayList<StopResponse>( stops.size() );
        for ( Stop stop : stops ) {
            list.add( toStopResponse( stop ) );
        }

        return list;
    }
}
