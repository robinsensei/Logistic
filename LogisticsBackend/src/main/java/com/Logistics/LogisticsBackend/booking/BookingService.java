package com.Logistics.LogisticsBackend.booking;

import com.Logistics.LogisticsBackend.booking.dto.BookingRequest;
import com.Logistics.LogisticsBackend.booking.dto.BookingResponse;
import com.Logistics.LogisticsBackend.exception.ScheduleFullException;
import com.Logistics.LogisticsBackend.schedule.Schedule;
import com.Logistics.LogisticsBackend.schedule.ScheduleRepository;
import com.Logistics.LogisticsBackend.user.User;
import com.Logistics.LogisticsBackend.user.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final ScheduleRepository scheduleRepository;
    private final UserRepository userRepository;
    private final BookingMapper bookingMapper;

    @Transactional
    public BookingResponse createBooking(BookingRequest request) {

        Schedule schedule = scheduleRepository.findById(request.getScheduleId())
                .orElseThrow(() -> new EntityNotFoundException("Schedule not found with id: " + request.getScheduleId()));

        User client = userRepository.findById(request.getClientId())
                .orElseThrow(() -> new EntityNotFoundException("Client not found with id: " + request.getClientId()));

        int busCapacity = schedule.getBus().getCapacity();


        long existingBookings = bookingRepository.countByScheduleIdAndStatus(
                schedule.getId(),
                BookingStatus.CONFIRMED
        );

        if (existingBookings >= busCapacity) {
            throw new ScheduleFullException("Booking failed: The bus for this schedule is already full.");
        }

        Booking newBooking = Booking.builder()
                .client(client)
                .schedule(schedule)
                .status(BookingStatus.CONFIRMED)
                .ticketQrCode(UUID.randomUUID().toString())
                .build();

        Booking savedBooking = bookingRepository.save(newBooking);

        return bookingMapper.toBookingResponse(savedBooking);
    }
}