package com.Logistics.LogisticsBackend.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.CONFLICT)
public class ScheduleFullException extends RuntimeException {
    public ScheduleFullException(String message) {
        super(message);
    }
}