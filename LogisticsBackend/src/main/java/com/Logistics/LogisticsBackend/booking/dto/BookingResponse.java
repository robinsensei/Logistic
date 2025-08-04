package com.Logistics.LogisticsBackend.booking.dto;

import java.time.LocalDateTime;

import com.Logistics.LogisticsBackend.booking.BookingStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookingResponse {
    private Long id;
    private BookingStatus status;
    private String ticketQrCode;
    private LocalDateTime bookedAt;
    private ClientInfo client;
    private ScheduleInfo schedule;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ClientInfo {
        private Integer id;
        private String firstname;
        private String lastname;
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ScheduleInfo {
        private Long id;
        private LocalDateTime startTime;
        private LocalDateTime endTime;
        private String routeName;
        private String busPlateNumber;
    }
}