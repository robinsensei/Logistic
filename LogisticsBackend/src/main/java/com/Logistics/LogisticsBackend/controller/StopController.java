package com.Logistics.LogisticsBackend.controller;

import com.Logistics.LogisticsBackend.stop.StopResponse;
import com.Logistics.LogisticsBackend.stop.StopService;
import com.Logistics.LogisticsBackend.stop.StopRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/stops")
@RequiredArgsConstructor
public class StopController {


    private final StopService stopService;

    @PostMapping
    public ResponseEntity<StopResponse> createStop(@RequestBody StopRequest request) {

        StopResponse savedStop = stopService.createStop(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedStop);
    }

    @GetMapping
    public ResponseEntity<List<StopResponse>> getAllStops() {

        return ResponseEntity.ok(stopService.getAllStops());
    }

    @GetMapping("/{id}")
    public ResponseEntity<StopResponse> getStopById(@PathVariable Integer id) {

        return ResponseEntity.ok(stopService.getStopById(id));
    }
}