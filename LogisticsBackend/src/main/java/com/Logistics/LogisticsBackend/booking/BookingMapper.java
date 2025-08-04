package com.Logistics.LogisticsBackend.booking;

import com.Logistics.LogisticsBackend.booking.dto.BookingResponse;
import com.Logistics.LogisticsBackend.schedule.Schedule;
import com.Logistics.LogisticsBackend.user.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface BookingMapper {

    BookingResponse toBookingResponse(Booking booking);
    BookingResponse.ClientInfo toClientInfo(User user);

    @Mapping(source = "route.name", target = "routeName")
    @Mapping(source = "bus.plateNumber", target = "busPlateNumber")
    BookingResponse.ScheduleInfo toScheduleInfo(Schedule schedule);
}