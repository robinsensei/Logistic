package com.Logistics.LogisticsBackend.schedule;

import com.Logistics.LogisticsBackend.bus.Bus;
import com.Logistics.LogisticsBackend.bus.BusRepository;
import com.Logistics.LogisticsBackend.route.Route;
import com.Logistics.LogisticsBackend.route.RouteRepository;
import com.Logistics.LogisticsBackend.schedule.dto.ScheduleResponse;
import com.Logistics.LogisticsBackend.user.Role;
import com.Logistics.LogisticsBackend.user.User;
import com.Logistics.LogisticsBackend.user.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ScheduleService {

    private final ScheduleRepository scheduleRepository;
    private final RouteRepository routeRepository;
    private final BusRepository busRepository;
    private final UserRepository userRepository;
    private final ScheduleMapper scheduleMapper;

    @Transactional
    public ScheduleResponse createSchedule(ScheduleRequest request) {

        Route route = findRouteOrThrow(request.getRouteId());
        Bus bus = findBusOrThrow(request.getBusId());
        User driver = findUserOrThrow(request.getDriverId(), Role.DRIVER);
        User conductor = findUserOrThrow(request.getConductorId(), Role.CONDUCTOR);


        validateAndCheckConflicts(bus.getId(), driver.getId(), request.getStartTime(), request.getEndTime());


        Schedule newSchedule = Schedule.builder()
                .route(route)
                .bus(bus)
                .driver(driver)
                .conductor(conductor)
                .startTime(request.getStartTime())
                .endTime(request.getEndTime())
                .build();

        Schedule savedSchedule = scheduleRepository.save(newSchedule);

        return scheduleMapper.toScheduleResponse(savedSchedule);
    }

    @Transactional(readOnly = true)
    public List<ScheduleResponse> getAllSchedules() {
        return scheduleRepository.findAll()
                .stream()
                .map(scheduleMapper::toScheduleResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ScheduleResponse getScheduleById(Long scheduleId) {
        return scheduleRepository.findById(scheduleId)
                .map(scheduleMapper::toScheduleResponse)
                .orElseThrow(() -> new EntityNotFoundException("Schedule not found with id: " + scheduleId));
    }

    @Transactional
    public ScheduleResponse updateSchedule(Long scheduleId, ScheduleRequest request) {

        Schedule scheduleToUpdate = scheduleRepository.findById(scheduleId)
                .orElseThrow(() -> new EntityNotFoundException("Schedule not found with id: " + scheduleId));


        boolean isConflictCheckNeeded = request.getBusId() != null || request.getDriverId() != null ||
                request.getStartTime() != null || request.getEndTime() != null;

        if (isConflictCheckNeeded) {

            Long finalBusId = request.getBusId() != null ? request.getBusId() : scheduleToUpdate.getBus().getId();
            Integer finalDriverId = request.getDriverId() != null ? request.getDriverId() : scheduleToUpdate.getDriver().getId();
            LocalDateTime finalStartTime = request.getStartTime() != null ? request.getStartTime() : scheduleToUpdate.getStartTime();
            LocalDateTime finalEndTime = request.getEndTime() != null ? request.getEndTime() : scheduleToUpdate.getEndTime();

            validateAndCheckConflictsForUpdate(scheduleId, finalBusId, finalDriverId, finalStartTime, finalEndTime);
        }

        if (request.getRouteId() != null) {
            scheduleToUpdate.setRoute(findRouteOrThrow(request.getRouteId()));
        }
        if (request.getBusId() != null) {
            scheduleToUpdate.setBus(findBusOrThrow(request.getBusId()));
        }
        if (request.getDriverId() != null) {
            scheduleToUpdate.setDriver(findUserOrThrow(request.getDriverId(), Role.DRIVER));
        }
        if (request.getConductorId() != null) {
            scheduleToUpdate.setConductor(findUserOrThrow(request.getConductorId(), Role.CONDUCTOR));
        }
        if (request.getStartTime() != null) {
            scheduleToUpdate.setStartTime(request.getStartTime());
        }
        if (request.getEndTime() != null) {
            scheduleToUpdate.setEndTime(request.getEndTime());
        }

        Schedule updatedSchedule = scheduleRepository.save(scheduleToUpdate);
        return scheduleMapper.toScheduleResponse(updatedSchedule);
    }

    @Transactional
    public void cancelSchedule(Long scheduleId) {
        Schedule schedule = scheduleRepository.findById(scheduleId)
                .orElseThrow(() -> new EntityNotFoundException("Schedule not found with id: " + scheduleId));

        schedule.setActive(false);
        scheduleRepository.save(schedule);
    }
    private User findUserOrThrow(Integer userId, Role expectedRole) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User not found with id: " + userId));
        if (user.getRole() != expectedRole) {
            throw new IllegalStateException("User with id " + userId + " does not have the required role of " + expectedRole);
        }
        return user;
    }

    private Bus findBusOrThrow(Long busId) {
        return busRepository.findById(busId)
                .orElseThrow(() -> {
                    return new EntityNotFoundException("Bus not found with id: " + busId);
                });
    }

    private Route findRouteOrThrow(Long routeId) {
        return routeRepository.findById(routeId)
                .orElseThrow(() -> new EntityNotFoundException("Route not found with id: " + routeId));
    }


    private void validateAndCheckConflicts(Long busId, Integer driverId, LocalDateTime startTime, LocalDateTime endTime) {
        if (endTime == null || startTime == null) {
            throw new IllegalStateException("Start and end times must be provided for schedule conflict checking.");
        }
        if (startTime.isAfter(endTime)) {
            throw new IllegalStateException("Schedule start time must be before the end time.");
        }
        boolean conflictExists = scheduleRepository.existsConflictingSchedule(busId, driverId, startTime, endTime);
        if (conflictExists) {
            throw new IllegalStateException("The selected bus or driver is already scheduled for an overlapping time period.");
        }
    }


    private void validateAndCheckConflictsForUpdate(Long scheduleId, Long busId, Integer driverId, LocalDateTime startTime, LocalDateTime endTime) {
        if (startTime.isAfter(endTime)) {
            throw new IllegalStateException("Schedule start time must be before the end time.");
        }
        boolean conflictExists = scheduleRepository.existsConflictingScheduleForUpdate(scheduleId, busId, driverId, startTime, endTime);
        if (conflictExists) {
            throw new IllegalStateException("The updated time, bus, or driver conflicts with another existing schedule.");
        }
    }
}