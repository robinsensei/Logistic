package com.Logistics.LogisticsBackend.stop;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StopRepository extends JpaRepository<Stop, Integer> {

    Optional<Stop> findByName(String name);
}