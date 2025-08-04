package com.Logistics.LogisticsBackend.bus;

import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-07-30T14:14:22+0800",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 24.0.1 (Oracle Corporation)"
)
@Component
public class BusMapperImpl implements BusMapper {

    @Override
    public Bus toBus(BusRequest request) {
        if ( request == null ) {
            return null;
        }

        Bus.BusBuilder bus = Bus.builder();

        bus.plateNumber( request.getPlateNumber() );
        bus.capacity( request.getCapacity() );
        bus.model( request.getModel() );
        bus.status( request.getStatus() );

        return bus.build();
    }

    @Override
    public void updateBusFromRequest(BusRequest request, Bus bus) {
        if ( request == null ) {
            return;
        }

        bus.setPlateNumber( request.getPlateNumber() );
        bus.setCapacity( request.getCapacity() );
        bus.setModel( request.getModel() );
        bus.setStatus( request.getStatus() );
    }
}
