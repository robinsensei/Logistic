package com.Logistics.LogisticsBackend.booking;

import com.Logistics.LogisticsBackend.schedule.Schedule;
import com.Logistics.LogisticsBackend.user.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "booking", uniqueConstraints = {

        @UniqueConstraint(columnNames = {"client_id", "schedule_id"})
})
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;



    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "client_id", nullable = false)
    private User client;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "schedule_id", nullable = false)
    private Schedule schedule;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BookingStatus status;

    @Column(unique = true, nullable = false)
    private String ticketQrCode;


    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime bookedAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}