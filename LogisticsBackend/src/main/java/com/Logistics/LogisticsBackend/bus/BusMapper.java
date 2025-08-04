package com.Logistics.LogisticsBackend.bus;

import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;


@Mapper(componentModel = "spring")
public interface BusMapper {
    Bus toBus(BusRequest request);
    void updateBusFromRequest(BusRequest request, @MappingTarget Bus bus);
}