package com.Logistics.LogisticsBackend.booking;

import com.Logistics.LogisticsBackend.booking.dto.BookingResponse;
import com.Logistics.LogisticsBackend.bus.Bus;
import com.Logistics.LogisticsBackend.route.Route;
import com.Logistics.LogisticsBackend.schedule.Schedule;
import com.Logistics.LogisticsBackend.user.User;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-07-30T12:22:07+0800",
    comments = "version: 1.5.5.Final, compiler: javac, environment: Java 24.0.1 (Oracle Corporation)"
)
@Component
public class BookingMapperImpl implements BookingMapper {

    @Override
    public BookingResponse toBookingResponse(Booking booking) {
        if ( booking == null ) {
            return null;
        }

        BookingResponse.BookingResponseBuilder bookingResponse = BookingResponse.builder();

        bookingResponse.id( booking.getId() );
        bookingResponse.status( booking.getStatus() );
        bookingResponse.ticketQrCode( booking.getTicketQrCode() );
        bookingResponse.bookedAt( booking.getBookedAt() );
        bookingResponse.client( toClientInfo( booking.getClient() ) );
        bookingResponse.schedule( toScheduleInfo( booking.getSchedule() ) );

        return bookingResponse.build();
    }

    @Override
    public BookingResponse.ClientInfo toClientInfo(User user) {
        if ( user == null ) {
            return null;
        }

        BookingResponse.ClientInfo.ClientInfoBuilder clientInfo = BookingResponse.ClientInfo.builder();

        clientInfo.id( user.getId() );
        clientInfo.firstname( user.getFirstname() );
        clientInfo.lastname( user.getLastname() );

        return clientInfo.build();
    }

    @Override
    public BookingResponse.ScheduleInfo toScheduleInfo(Schedule schedule) {
        if ( schedule == null ) {
            return null;
        }

        BookingResponse.ScheduleInfo.ScheduleInfoBuilder scheduleInfo = BookingResponse.ScheduleInfo.builder();

        scheduleInfo.routeName( scheduleRouteName( schedule ) );
        scheduleInfo.busPlateNumber( scheduleBusPlateNumber( schedule ) );
        scheduleInfo.id( schedule.getId() );
        scheduleInfo.startTime( schedule.getStartTime() );
        scheduleInfo.endTime( schedule.getEndTime() );

        return scheduleInfo.build();
    }

    private String scheduleRouteName(Schedule schedule) {
        if ( schedule == null ) {
            return null;
        }
        Route route = schedule.getRoute();
        if ( route == null ) {
            return null;
        }
        String name = route.getName();
        if ( name == null ) {
            return null;
        }
        return name;
    }

    private String scheduleBusPlateNumber(Schedule schedule) {
        if ( schedule == null ) {
            return null;
        }
        Bus bus = schedule.getBus();
        if ( bus == null ) {
            return null;
        }
        String plateNumber = bus.getPlateNumber();
        if ( plateNumber == null ) {
            return null;
        }
        return plateNumber;
    }
}
