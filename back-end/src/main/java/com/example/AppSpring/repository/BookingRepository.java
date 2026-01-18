package com.example.AppSpring.repository;

import com.example.AppSpring.entity.Booking;
import com.example.AppSpring.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByRoom(Room room);

    List<Booking> findByUserName(String userName);

    /**
     * Trouve les réservations qui chevauchent un créneau donné pour une salle spécifique.
     * Une réservation chevauche si :
     * - Elle commence avant la fin du créneau demandé ET
     * - Elle se termine après le début du créneau demandé
     */
    @Query("SELECT b FROM Booking b WHERE b.room = :room " +
           "AND b.startTime < :endTime AND b.endTime > :startTime")
    List<Booking> findConflictingBookings(
            @Param("room") Room room,
            @Param("startTime") LocalDateTime startTime,
            @Param("endTime") LocalDateTime endTime
    );

    /**
     * Trouve les réservations qui chevauchent un créneau donné pour une salle,
     * en excluant une réservation spécifique (utile pour les mises à jour).
     */
    @Query("SELECT b FROM Booking b WHERE b.room = :room " +
           "AND b.id <> :excludeId " +
           "AND b.startTime < :endTime AND b.endTime > :startTime")
    List<Booking> findConflictingBookingsExcluding(
            @Param("room") Room room,
            @Param("startTime") LocalDateTime startTime,
            @Param("endTime") LocalDateTime endTime,
            @Param("excludeId") Long excludeId
    );
}
