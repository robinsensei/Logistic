package com.Logistics.LogisticsBackend.controller; // Assuming this is your package

import com.Logistics.LogisticsBackend.bus.Bus;
import com.Logistics.LogisticsBackend.bus.BusRequest;
import com.Logistics.LogisticsBackend.bus.BusService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/buses")
@RequiredArgsConstructor
public class BusController {

    private final BusService busService;

    @PostMapping
    public ResponseEntity<Bus> createBus(@Valid @RequestBody BusRequest request) {
        Bus createdBus = busService.createBus(request);
        return new ResponseEntity<>(createdBus, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<Bus>> getAllBuses() {
        return ResponseEntity.ok(busService.getAllBuses());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Bus> getBusById(@PathVariable Long id) {
        return ResponseEntity.ok(busService.getBusById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Bus> updateBus(@PathVariable Long id, @Valid @RequestBody BusRequest request) {
        Bus updatedBus = busService.updateBus(id, request);
        return ResponseEntity.ok(updatedBus);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBus(@PathVariable Long id) {
        busService.deleteBus(id);
        return ResponseEntity.noContent().build();
    }
}