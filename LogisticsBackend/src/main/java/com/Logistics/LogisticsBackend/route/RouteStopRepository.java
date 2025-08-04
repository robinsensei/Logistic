package com.Logistics.LogisticsBackend.route;

import com.Logistics.LogisticsBackend.stop.Stop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RouteStopRepository extends JpaRepository<RouteStop, Long> {

    boolean existsByRouteAndStop(Route route, Stop stop);

}