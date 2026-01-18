import { useState, useEffect } from "react";

const API_BASE_URL = "http://localhost:8082/api";

export default function AddBookingForm({ onBookingAdded }) {
  const [formData, setFormData] = useState({
    roomId: "",
    userName: "",
    startTime: "",
    endTime: "",
  });
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [roomsLoading, setRoomsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      setRoomsLoading(true);
      const response = await fetch(`${API_BASE_URL}/rooms`);

      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des salles");
      }

      const data = await response.json();
      setRooms(data);
    } catch (err) {
      console.error("Erreur:", err);
      setError("Impossible de charger les salles disponibles");
    } finally {
      setRoomsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    // Validation
    if (!formData.roomId) {
      setError("Sélectionnez une salle");
      setLoading(false);
      return;
    }

    if (!formData.userName.trim()) {
      setError("Le nom du réservateur est obligatoire");
      setLoading(false);
      return;
    }

    if (!formData.startTime || !formData.endTime) {
      setError("Les dates de début et fin sont obligatoires");
      setLoading(false);
      return;
    }

    const startDate = new Date(formData.startTime);
    const endDate = new Date(formData.endTime);

    if (startDate >= endDate) {
      setError("La date de fin doit être après la date de début");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          roomId: parseInt(formData.roomId),
          userName: formData.userName,
          startTime: formData.startTime,
          endTime: formData.endTime,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || "Erreur lors de la création de la réservation",
        );
      }

      setSuccess(true);
      setFormData({ roomId: "", userName: "", startTime: "", endTime: "" });

      // Masquer le message de succès après 3 secondes
      setTimeout(() => setSuccess(false), 3000);

      // Appeler le callback pour rafraîchir la liste
      onBookingAdded();
    } catch (err) {
      setError(err.message);
      console.error("Erreur:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow-md p-6 max-w-2xl"
    >
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        Ajouter une Réservation
      </h3>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-lg mb-4">
          ✓ Réservation créée avec succès !
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-gray-700 font-medium mb-2">Salle</label>
          <select
            name="roomId"
            value={formData.roomId}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={roomsLoading}
          >
            <option value="">
              {roomsLoading ? "Chargement..." : "Sélectionnez une salle"}
            </option>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name} (Capacité: {room.capacity})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Nom du réservateur
          </label>
          <input
            type="text"
            name="userName"
            value={formData.userName}
            onChange={handleChange}
            placeholder="Ex: Jean Dupont"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2">Début</label>
          <input
            type="datetime-local"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-2">Fin</label>
          <input
            type="datetime-local"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || roomsLoading}
        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition"
      >
        {loading ? "Réservation en cours..." : "+ Créer la réservation"}
      </button>
    </form>
  );
}
