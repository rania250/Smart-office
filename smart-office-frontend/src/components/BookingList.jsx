import { useEffect, useState } from "react";

const API_BASE_URL = "http://localhost:8082/api";

export default function BookingList({ refresh }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, [refresh]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/bookings`);

      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des réservations");
      }

      const data = await response.json();
      setBookings(data);
    } catch (err) {
      setError(err.message);
      console.error("Erreur:", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteBooking = async (id) => {
    if (
      !window.confirm("Êtes-vous sûr de vouloir supprimer cette réservation ?")
    )
      return;

    try {
      const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la suppression");
      }

      fetchBookings();
    } catch (err) {
      setError(err.message);
    }
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleString("fr-FR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des réservations...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <p className="text-red-600 font-semibold mb-2">⚠️ Erreur</p>
        <p className="text-red-500">{error}</p>
        <p className="text-red-400 text-sm mt-2">
          Assurez-vous que le backend est en cours d'exécution sur
          http://localhost:8082
        </p>
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
        <p className="text-blue-600">Aucune réservation. Créez-en une !</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <div
          key={booking.id}
          className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500 hover:shadow-lg transition-shadow"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-500 font-medium">Salle</p>
              <p className="text-lg font-bold text-gray-800">
                {booking.room?.name || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 font-medium">Réservateur</p>
              <p className="text-lg font-bold text-gray-800">
                {booking.userName}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 font-medium">Début</p>
              <p className="text-sm text-gray-700">
                {formatDateTime(booking.startTime)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 font-medium">Fin</p>
              <p className="text-sm text-gray-700">
                {formatDateTime(booking.endTime)}
              </p>
            </div>
          </div>

          {booking.room && (
            <div className="text-sm text-gray-600 mb-4">
              <span className="bg-gray-100 px-2 py-1 rounded">
                📍 Capacité: {booking.room.capacity} personnes
              </span>
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={() => deleteBooking(booking.id)}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition font-medium max-w-xs"
            >
              Annuler
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
