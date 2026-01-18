import { useEffect, useState } from "react";

const API_BASE_URL = "http://localhost:8082/api";

export default function RoomList({ refresh }) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRooms();
  }, [refresh]);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/rooms`);

      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des salles");
      }

      const data = await response.json();
      setRooms(data);
    } catch (err) {
      setError(err.message);
      console.error("Erreur:", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteRoom = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette salle ?"))
      return;

    try {
      const response = await fetch(`${API_BASE_URL}/rooms/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la suppression");
      }

      fetchRooms();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des salles...</p>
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

  if (rooms.length === 0) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
        <p className="text-blue-600">Aucune salle disponible. Créez-en une !</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {rooms.map((room) => (
        <div
          key={room.id}
          className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-blue-500"
        >
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-gray-800">{room.name}</h3>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              ID: {room.id}
            </span>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center text-gray-700">
              <span className="text-xl mr-3">👥</span>
              <div>
                <p className="text-sm text-gray-500">Capacité</p>
                <p className="font-semibold">{room.capacity} personnes</p>
              </div>
            </div>

            <div className="flex items-start text-gray-700">
              <span className="text-xl mr-3">🛠️</span>
              <div>
                <p className="text-sm text-gray-500">Équipements</p>
                <p className="font-semibold text-sm">
                  {room.equipment || "Aucun équipement"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => deleteRoom(room.id)}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition font-medium"
            >
              Supprimer
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
