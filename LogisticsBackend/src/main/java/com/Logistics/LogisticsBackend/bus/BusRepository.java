package com.Logistics.LogisticsBackend.bus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BusRepository extends JpaRepository<Bus, Long> {

    Optional<Bus> findByPlateNumber(String plateNumber);
    boolean existsByPlateNumber(String plateNumber);
    List<Bus> findByStatus(BusStatus status);
}