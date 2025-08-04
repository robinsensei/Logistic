package com.Logistics.LogisticsBackend.schedule;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;

@Repository
public interface ScheduleRepository extends JpaRepository<Schedule, Long> {


    @Query("SELECT CASE WHEN COUNT(s) > 0 THEN TRUE ELSE FALSE END " +
            "FROM Schedule s " +
            "WHERE (s.bus.id = :busId OR s.driver.id = :driverId) " +
            "AND s.startTime < :endTime AND s.endTime > :startTime")
    boolean existsConflictingSchedule(

            @Param("busId") Long busId,
            @Param("driverId") Integer driverId,
            @Param("startTime") LocalDateTime startTime,
            @Param("endTime") LocalDateTime endTime
    );

    @Query("SELECT CASE WHEN COUNT(s) > 0 THEN TRUE ELSE FALSE END " +
            "FROM Schedule s " +
            "WHERE s.id <> :scheduleId " +
            "AND (s.bus.id = :busId OR s.driver.id = :driverId) " +
            "AND s.startTime < :endTime AND s.endTime > :startTime")
    boolean existsConflictingScheduleForUpdate(
            @Param("scheduleId") Long scheduleId,

            @Param("busId") Long busId,
            @Param("driverId") Integer driverId,
            @Param("startTime") LocalDateTime startTime,
            @Param("endTime") LocalDateTime endTime
    );
}