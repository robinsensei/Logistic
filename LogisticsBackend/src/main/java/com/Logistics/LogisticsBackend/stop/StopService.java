package com.Logistics.LogisticsBackend.stop;

import java.util.List;
import org.springframework.stereotype.Service;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StopService {

    private final StopRepository stopRepository;
    private final StopMapper stopMapper;


    public List<StopResponse> getAllStops() {
        List<Stop> stops = stopRepository.findAll();
        return stopMapper.toStopResponseList(stops);
    }

    public StopResponse getStopById(Integer id) {
        return stopRepository.findById(id)
                .map(stopMapper::toStopResponse)
                .orElseThrow(() -> new EntityNotFoundException("Stop not found with id: " + id));
    }

    public StopResponse createStop(StopRequest request) {
        stopRepository.findByName(request.getName()).ifPresent(s -> {
            throw new IllegalStateException("A stop with the name '" + request.getName() + "' already exists.");
        });

        Stop newStop = Stop.builder()
                .name(request.getName())
                .description(request.getDescription())
                .build();

        Stop savedStop = stopRepository.save(newStop);

        return stopMapper.toStopResponse(savedStop);
    }
}