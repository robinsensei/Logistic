package com.Logistics.LogisticsBackend.stop;

import org.mapstruct.Mapper;
import java.util.List;

@Mapper(componentModel = "spring")
public interface StopMapper {

    StopResponse toStopResponse(Stop stop);

    List<StopResponse> toStopResponseList(List<Stop> stops);
}