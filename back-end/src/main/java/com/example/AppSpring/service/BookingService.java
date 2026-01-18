package com.example.AppSpring.service;

import com.example.AppSpring.entity.Booking;
import com.example.AppSpring.entity.Room;
import com.example.AppSpring.repository.BookingRepository;
import com.example.AppSpring.repository.RoomRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;

    public BookingService(BookingRepository bookingRepository, RoomRepository roomRepository) {
        this.bookingRepository = bookingRepository;
        this.roomRepository = roomRepository;
    }

    public List<Booking> findAll() {
        return bookingRepository.findAll();
    }

    public Optional<Booking> findById(Long id) {
        return bookingRepository.findById(id);
    }

    public List<Booking> findByRoom(Room room) {
        return bookingRepository.findByRoom(room);
    }

    public List<Booking> findByUserName(String userName) {
        return bookingRepository.findByUserName(userName);
    }

    /**
     * Vérifie si une salle est disponible pour un créneau donné.
     *
     * @param room      La salle à vérifier
     * @param startTime Début du créneau
     * @param endTime   Fin du créneau
     * @return true si la salle est disponible, false sinon
     */
    public boolean isRoomAvailable(Room room, LocalDateTime startTime, LocalDateTime endTime) {
        List<Booking> conflictingBookings = bookingRepository.findConflictingBookings(room, startTime, endTime);
        return conflictingBookings.isEmpty();
    }

    /**
     * Vérifie si une salle est disponible pour un créneau donné, en excluant une réservation spécifique.
     * Utile pour les mises à jour de réservation.
     *
     * @param room      La salle à vérifier
     * @param startTime Début du créneau
     * @param endTime   Fin du créneau
     * @param excludeBookingId ID de la réservation à exclure de la vérification
     * @return true si la salle est disponible, false sinon
     */
    public boolean isRoomAvailableExcluding(Room room, LocalDateTime startTime, LocalDateTime endTime, Long excludeBookingId) {
        List<Booking> conflictingBookings = bookingRepository.findConflictingBookingsExcluding(room, startTime, endTime, excludeBookingId);
        return conflictingBookings.isEmpty();
    }

    /**
     * Crée une nouvelle réservation après vérification de la disponibilité.
     *
     * @param roomId    ID de la salle à réserver
     * @param userName  Nom de l'utilisateur
     * @param startTime Début de la réservation
     * @param endTime   Fin de la réservation
     * @return La réservation créée
     * @throws RuntimeException si la salle n'existe pas ou n'est pas disponible
     */
    @Transactional
    public Booking createBooking(Long roomId, String userName, LocalDateTime startTime, LocalDateTime endTime) {
        // Validation des dates
        if (startTime.isAfter(endTime) || startTime.isEqual(endTime)) {
            throw new IllegalArgumentException("La date de début doit être antérieure à la date de fin");
        }

        // Récupérer la salle
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Salle non trouvée avec l'id: " + roomId));

        // Vérifier la disponibilité
        if (!isRoomAvailable(room, startTime, endTime)) {
            throw new RuntimeException("La salle n'est pas disponible pour ce créneau");
        }

        // Créer et sauvegarder la réservation
        Booking booking = new Booking(room, userName, startTime, endTime);
        return bookingRepository.save(booking);
    }

    /**
     * Met à jour une réservation existante après vérification de la disponibilité.
     *
     * @param id             ID de la réservation à mettre à jour
     * @param roomId         ID de la nouvelle salle (peut être la même)
     * @param userName       Nouveau nom d'utilisateur
     * @param startTime      Nouvelle date de début
     * @param endTime        Nouvelle date de fin
     * @return La réservation mise à jour
     * @throws RuntimeException si la réservation/salle n'existe pas ou si le créneau n'est pas disponible
     */
    @Transactional
    public Booking updateBooking(Long id, Long roomId, String userName, LocalDateTime startTime, LocalDateTime endTime) {
        // Validation des dates
        if (startTime.isAfter(endTime) || startTime.isEqual(endTime)) {
            throw new IllegalArgumentException("La date de début doit être antérieure à la date de fin");
        }

        // Récupérer la réservation existante
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Réservation non trouvée avec l'id: " + id));

        // Récupérer la salle
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Salle non trouvée avec l'id: " + roomId));

        // Vérifier la disponibilité (en excluant la réservation actuelle)
        if (!isRoomAvailableExcluding(room, startTime, endTime, id)) {
            throw new RuntimeException("La salle n'est pas disponible pour ce créneau");
        }

        // Mettre à jour la réservation
        booking.setRoom(room);
        booking.setUserName(userName);
        booking.setStartTime(startTime);
        booking.setEndTime(endTime);

        return bookingRepository.save(booking);
    }

    /**
     * Supprime une réservation.
     *
     * @param id ID de la réservation à supprimer
     * @throws RuntimeException si la réservation n'existe pas
     */
    public void deleteById(Long id) {
        if (!bookingRepository.existsById(id)) {
            throw new RuntimeException("Réservation non trouvée avec l'id: " + id);
        }
        bookingRepository.deleteById(id);
    }
}
