package com.Logistics.LogisticsBackend.booking;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    long countByScheduleIdAndStatus(Long scheduleId, BookingStatus status);

    List<Booking> findByClientId(Integer clientId);
}