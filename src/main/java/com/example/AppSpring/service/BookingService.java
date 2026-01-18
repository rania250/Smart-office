package com.example.AppSpring.service;

import com.example.AppSpring.entity.Booking;
import com.example.AppSpring.entity.Room;
import com.example.AppSpring.repository.BookingRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomService roomService;

    public BookingService(BookingRepository bookingRepository, RoomService roomService) {
        this.bookingRepository = bookingRepository;
        this.roomService = roomService;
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

    public Booking save(Booking booking) {
        // Validation de la salle
        if (booking.getRoom() == null || booking.getRoom().getId() == null) {
            throw new RuntimeException("Une salle doit être spécifiée");
        }

        // Récupérer la salle par son ID
        Room room = roomService.findById(booking.getRoom().getId())
                .orElseThrow(() -> new RuntimeException("Salle non trouvée avec l'ID: " + booking.getRoom().getId()));

        // Vérifier les chevauchements
        List<Booking> conflictingBookings = bookingRepository.findConflictingBookings(
                room,
                booking.getStartTime(),
                booking.getEndTime()
        );

        if (!conflictingBookings.isEmpty()) {
            throw new RuntimeException("La salle est déjà réservée pour cette période");
        }

        // Assigner la salle complète
        booking.setRoom(room);

        return bookingRepository.save(booking);
    }

    public Booking update(Long id, Booking bookingDetails) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));

        booking.setUserName(bookingDetails.getUserName());
        booking.setStartTime(bookingDetails.getStartTime());
        booking.setEndTime(bookingDetails.getEndTime());

        if (bookingDetails.getRoom() != null) {
            booking.setRoom(bookingDetails.getRoom());
        }

        return bookingRepository.save(booking);
    }

    public void deleteById(Long id) {
        if (!bookingRepository.existsById(id)) {
            throw new RuntimeException("Booking not found with id: " + id);
        }
        bookingRepository.deleteById(id);
    }
}
