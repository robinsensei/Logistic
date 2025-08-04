package com.Logistics.LogisticsBackend.bus;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class BusService {

    private final BusRepository busRepository;
    private final BusMapper busMapper;

    public Bus createBus(BusRequest request) {

        if (busRepository.existsByPlateNumber(request.getPlateNumber())) {
            throw new IllegalStateException("A bus with plate number '" + request.getPlateNumber() + "' already exists.");
        }
        Bus bus = busMapper.toBus(request);
        return busRepository.save(bus);
    }

    public List<Bus> getAllBuses() {
        return busRepository.findAll();
    }

    public Bus getBusById(Long id) {
        return busRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Bus not found with id: " + id));
    }

    @Transactional
    public Bus updateBus(Long id, BusRequest request) {

        Bus existingBus = busRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Cannot update. Bus not found with id: " + id));

        if (!Objects.equals(existingBus.getPlateNumber(), request.getPlateNumber()) && busRepository.existsByPlateNumber(request.getPlateNumber())) {
            throw new IllegalStateException("Cannot update to a plate number that already belongs to another bus.");
        }

        busMapper.updateBusFromRequest(request, existingBus);

        return existingBus;
    }

    public void deleteBus(Long id) {
        if (!busRepository.existsById(id)) {
            throw new EntityNotFoundException("Cannot delete. Bus not found with id: " + id);
        }
        busRepository.deleteById(id);
    }
}