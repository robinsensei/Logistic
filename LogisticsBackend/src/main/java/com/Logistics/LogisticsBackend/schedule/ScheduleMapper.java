package com.Logistics.LogisticsBackend.schedule;

import com.Logistics.LogisticsBackend.bus.Bus;
import com.Logistics.LogisticsBackend.route.Route;
import com.Logistics.LogisticsBackend.schedule.dto.BusSummaryResponse;
import com.Logistics.LogisticsBackend.schedule.dto.RouteSummaryResponse;
import com.Logistics.LogisticsBackend.schedule.dto.ScheduleResponse;
import com.Logistics.LogisticsBackend.schedule.dto.UserSummaryResponse;
import com.Logistics.LogisticsBackend.user.User;
import org.springframework.stereotype.Component;

@Component
public class ScheduleMapper {

    public ScheduleResponse toScheduleResponse(Schedule schedule) {
        if (schedule == null) {
            return null;
        }

        return ScheduleResponse.builder()
                .id(schedule.getId())
                .startTime(schedule.getStartTime())
                .endTime(schedule.getEndTime())
                .isActive(schedule.isActive())
                .createdAt(schedule.getCreatedAt())
                .route(toRouteSummary(schedule.getRoute()))
                .bus(toBusSummary(schedule.getBus()))
                .driver(toUserSummary(schedule.getDriver()))
                .conductor(toUserSummary(schedule.getConductor()))
                .build();
    }

    private UserSummaryResponse toUserSummary(User user) {
        if (user == null) return null;
        return UserSummaryResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstname())
                .lastName(user.getLastname())
                .build();
    }

    private RouteSummaryResponse toRouteSummary(Route route) {
        if (route == null) return null;
        return RouteSummaryResponse.builder()
                .id(route.getId())
                .name(route.getName())
                .code(route.getCode())
                .build();
    }

    private BusSummaryResponse toBusSummary(Bus bus) {
        if (bus == null) return null;
        return BusSummaryResponse.builder()
                .id(bus.getId())
                .plateNumber(bus.getPlateNumber())
                .build();
    }
}