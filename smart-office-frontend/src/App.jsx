import { useState, useEffect } from "react";

const API_URL = "http://localhost:8082/api";

// Composant Toast (Notification)
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor =
    type === "success"
      ? "bg-green-500"
      : type === "error"
        ? "bg-red-500"
        : "bg-blue-500";
  const icon = type === "success" ? "✓" : type === "error" ? "✕" : "ℹ";

  return (
    <div
      className={`${bgColor} text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-slide-in`}
    >
      <span className="text-xl font-bold">{icon}</span>
      <span>{message}</span>
    </div>
  );
}

// Composant Spinner
function Spinner() {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );
}

// Composant Badge d'état
function StatusBadge({ available = true }) {
  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${
        available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}
    >
      {available ? "🟢 Disponible" : "🔴 Occupée"}
    </span>
  );
}

function App() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState("rooms");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [roomForm, setRoomForm] = useState({
    name: "",
    capacity: "",
    equipment: "",
  });
  const [submitLoadingRoom, setSubmitLoadingRoom] = useState(false);

  const [bookingForm, setBookingForm] = useState({
    roomId: "",
    userName: "",
    startTime: "",
    endTime: "",
  });
  const [submitLoadingBooking, setSubmitLoadingBooking] = useState(false);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  useEffect(() => {
    fetchRooms();
    fetchBookings();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}/rooms`);
      if (!response.ok) throw new Error("Erreur lors du chargement des salles");
      const data = await response.json();
      setRooms(data);
    } catch (err) {
      setError(
        `⚠️ ${err.message}. Vérifiez que le backend est en cours d'exécution sur le port 8082.`,
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await fetch(`${API_URL}/bookings`);
      if (!response.ok)
        throw new Error("Erreur lors du chargement des réservations");
      const data = await response.json();
      setBookings(data);
    } catch (err) {
      console.error("Erreur bookings:", err);
      showToast("Erreur lors du chargement des réservations", "error");
    }
  };

  const isRoomOccupied = (roomId) => {
    const now = new Date();
    return bookings.some(
      (booking) =>
        booking.room?.id === roomId &&
        new Date(booking.startTime) <= now &&
        new Date(booking.endTime) >= now,
    );
  };

  const handleAddRoom = async (e) => {
    e.preventDefault();
    if (!roomForm.name.trim() || !roomForm.capacity) {
      showToast("Remplissez tous les champs obligatoires", "error");
      return;
    }

    setSubmitLoadingRoom(true);
    try {
      const response = await fetch(`${API_URL}/rooms`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: roomForm.name,
          capacity: parseInt(roomForm.capacity),
          equipment: roomForm.equipment || "",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || "Erreur lors de la création de la salle",
        );
      }

      setRoomForm({ name: "", capacity: "", equipment: "" });
      await fetchRooms();
      showToast("✓ Salle créée avec succès!", "success");
    } catch (err) {
      showToast(`Erreur: ${err.message}`, "error");
      console.error(err);
    } finally {
      setSubmitLoadingRoom(false);
    }
  };

  const handleAddBooking = async (e) => {
    e.preventDefault();
    if (
      !bookingForm.roomId ||
      !bookingForm.userName.trim() ||
      !bookingForm.startTime ||
      !bookingForm.endTime
    ) {
      showToast("Remplissez tous les champs", "error");
      return;
    }

    setSubmitLoadingBooking(true);
    try {
      const response = await fetch(`${API_URL}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roomId: parseInt(bookingForm.roomId),
          userName: bookingForm.userName,
          startTime: bookingForm.startTime,
          endTime: bookingForm.endTime,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || "Erreur lors de la création de la réservation",
        );
      }

      setBookingForm({ roomId: "", userName: "", startTime: "", endTime: "" });
      await fetchBookings();
      showToast("✓ Réservation créée avec succès!", "success");
    } catch (err) {
      showToast(`Erreur: ${err.message}`, "error");
      console.error(err);
    } finally {
      setSubmitLoadingBooking(false);
    }
  };

  const deleteRoom = async (id, name) => {
    if (
      !window.confirm(`Êtes-vous sûr de vouloir supprimer la salle "${name}"?`)
    ) {
      return;
    }

    setDeletingId(id);
    try {
      const response = await fetch(`${API_URL}/rooms/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Erreur lors de la suppression");

      await fetchRooms();
      showToast(`✓ Salle "${name}" supprimée avec succès!`, "success");
    } catch (err) {
      showToast(`Erreur: ${err.message}`, "error");
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  const deleteBooking = async (id) => {
    if (
      !window.confirm("Êtes-vous sûr de vouloir annuler cette réservation?")
    ) {
      return;
    }

    setDeletingId(id);
    try {
      const response = await fetch(`${API_URL}/bookings/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Erreur lors de la suppression");

      await fetchBookings();
      showToast("✓ Réservation annulée avec succès!", "success");
    } catch (err) {
      showToast(`Erreur: ${err.message}`, "error");
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Toast Container */}
      {toast && (
        <div className="fixed top-6 right-6 z-50">
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        </div>
      )}

      {/* Sidebar - FIXED */}
      <aside className="w-64 bg-gradient-to-b from-blue-600 to-blue-800 text-white shadow-2xl fixed top-0 left-0 h-screen flex flex-col overflow-y-auto">
        <div className="p-6 border-b border-blue-700 flex-shrink-0">
          <h1 className="text-3xl font-bold">🏢 Smart Office</h1>
          <p className="text-blue-100 text-sm mt-2">Gestion de Salles Pro</p>
        </div>

        <nav className="mt-8 space-y-2 px-4 flex-grow">
          <button
            onClick={() => setActiveTab("rooms")}
            className={`w-full text-left px-4 py-4 font-medium rounded-lg transition border-2 ${
              activeTab === "rooms"
                ? "bg-blue-500 border-white shadow-lg"
                : "border-transparent hover:bg-blue-700"
            }`}
          >
            📋 Salles ({rooms.length})
          </button>
          <button
            onClick={() => setActiveTab("bookings")}
            className={`w-full text-left px-4 py-4 font-medium rounded-lg transition border-2 ${
              activeTab === "bookings"
                ? "bg-blue-500 border-white shadow-lg"
                : "border-transparent hover:bg-blue-700"
            }`}
          >
            📅 Réservations ({bookings.length})
          </button>
        </nav>

        <div className="p-4 border-t border-blue-700 flex-shrink-0">
          <p className="text-xs text-blue-100">
            <strong>🔗 Backend Status:</strong>
          </p>
          <p className="text-xs text-green-300 font-mono mt-1">
            ✓ localhost:8082
          </p>
        </div>
      </aside>

      {/* Main Content - Prend tout l'espace sauf la sidebar */}
      <main className="flex-1 ml-64 overflow-y-auto h-screen">
        <div className="w-full bg-gray-50 min-h-screen">
          <div className="max-w-7xl mx-auto px-8 py-8">
            {/* Messages d'erreur */}
            {error && (
              <div className="mb-8 bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-xl shadow">
                <p className="font-bold text-lg">⚠️ Erreur de connexion</p>
                <p className="text-sm mt-2 break-words">{error}</p>
              </div>
            )}

            {/* TAB SALLES */}
            {activeTab === "rooms" && (
              <div>
                <div className="mb-12">
                  <h2 className="text-5xl font-bold text-gray-900">
                    📋 Gestion des Salles
                  </h2>
                  <p className="text-gray-500 mt-2 text-lg">
                    Créez et gérez vos salles de réunion
                  </p>
                  <div className="h-1 w-20 bg-blue-600 mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  {/* Formulaire - Colonne gauche */}
                  <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl shadow-xl p-8 sticky top-8 max-h-[calc(100vh-150px)] overflow-y-auto">
                      <h3 className="text-2xl font-bold text-gray-800 mb-6">
                        ➕ Ajouter une Salle
                      </h3>
                      <form onSubmit={handleAddRoom} className="space-y-5">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Nom <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="Ex: Salle de réunion A"
                            value={roomForm.name}
                            onChange={(e) =>
                              setRoomForm({ ...roomForm, name: e.target.value })
                            }
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Capacité <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="number"
                            placeholder="Ex: 10"
                            value={roomForm.capacity}
                            onChange={(e) =>
                              setRoomForm({
                                ...roomForm,
                                capacity: e.target.value,
                              })
                            }
                            min="1"
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Équipements
                          </label>
                          <input
                            type="text"
                            placeholder="Ex: Projecteur, Tableau"
                            value={roomForm.equipment}
                            onChange={(e) =>
                              setRoomForm({
                                ...roomForm,
                                equipment: e.target.value,
                              })
                            }
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition break-words"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={submitLoadingRoom}
                          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-3 rounded-lg transition shadow-lg"
                        >
                          {submitLoadingRoom ? "⏳ Création..." : "+ Créer"}
                        </button>
                      </form>
                    </div>
                  </div>

                  {/* Liste - Colonnes droite */}
                  <div className="lg:col-span-3">
                    {loading ? (
                      <div className="bg-white rounded-2xl shadow-lg p-12">
                        <Spinner />
                      </div>
                    ) : rooms.length === 0 ? (
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-12 rounded-2xl border-2 border-blue-200 text-center shadow-lg">
                        <p className="text-blue-600 text-2xl font-bold">
                          📭 Aucune salle
                        </p>
                        <p className="text-blue-500 text-sm mt-2">
                          Créez-en une via le formulaire!
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {rooms.map((room) => {
                          const occupied = isRoomOccupied(room.id);
                          return (
                            <div
                              key={room.id}
                              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:border-blue-400 transition-all duration-300 p-6 border-2 border-transparent"
                            >
                              <div className="flex justify-between items-start mb-4 gap-4">
                                <h4 className="text-xl font-bold text-gray-800 break-words flex-1">
                                  {room.name}
                                </h4>
                                <div className="flex-shrink-0">
                                  <StatusBadge available={!occupied} />
                                </div>
                              </div>

                              <div className="space-y-3 mb-6">
                                <div className="flex items-center bg-blue-50 p-3 rounded-lg">
                                  <span className="text-2xl mr-3 flex-shrink-0">
                                    👥
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-xs text-gray-500 font-bold">
                                      Capacité
                                    </p>
                                    <p className="font-bold text-gray-900">
                                      {room.capacity} pers.
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-start bg-green-50 p-3 rounded-lg">
                                  <span className="text-2xl mr-3 flex-shrink-0">
                                    🛠️
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs text-gray-500 font-bold">
                                      Équipements
                                    </p>
                                    <p className="font-semibold text-sm text-gray-900 break-words">
                                      {room.equipment || "Aucun"}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              <button
                                onClick={() => deleteRoom(room.id, room.name)}
                                disabled={deletingId === room.id}
                                className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white py-2 rounded-lg font-semibold transition"
                              >
                                {deletingId === room.id ? "⏳" : "🗑️"} Supprimer
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB RÉSERVATIONS */}
            {activeTab === "bookings" && (
              <div>
                <div className="mb-12">
                  <h2 className="text-5xl font-bold text-gray-900">
                    📅 Réservations
                  </h2>
                  <p className="text-gray-500 mt-2 text-lg">
                    Créez et gérez vos réservations
                  </p>
                  <div className="h-1 w-20 bg-green-600 mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  {/* Formulaire */}
                  <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl shadow-xl p-8 sticky top-8 max-h-[calc(100vh-150px)] overflow-y-auto">
                      <h3 className="text-2xl font-bold text-gray-800 mb-6">
                        ➕ Ajouter
                      </h3>
                      <form onSubmit={handleAddBooking} className="space-y-5">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Salle <span className="text-red-500">*</span>
                          </label>
                          <select
                            value={bookingForm.roomId}
                            onChange={(e) =>
                              setBookingForm({
                                ...bookingForm,
                                roomId: e.target.value,
                              })
                            }
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                          >
                            <option value="">Sélectionnez</option>
                            {rooms.map((room) => (
                              <option key={room.id} value={room.id}>
                                {room.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Réservateur <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="Jean Dupont"
                            value={bookingForm.userName}
                            onChange={(e) =>
                              setBookingForm({
                                ...bookingForm,
                                userName: e.target.value,
                              })
                            }
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Début <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="datetime-local"
                            value={bookingForm.startTime}
                            onChange={(e) =>
                              setBookingForm({
                                ...bookingForm,
                                startTime: e.target.value,
                              })
                            }
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Fin <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="datetime-local"
                            value={bookingForm.endTime}
                            onChange={(e) =>
                              setBookingForm({
                                ...bookingForm,
                                endTime: e.target.value,
                              })
                            }
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={submitLoadingBooking}
                          className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:from-gray-400 disabled:to-gray-400 text-white font-bold py-3 rounded-lg transition shadow-lg"
                        >
                          {submitLoadingBooking ? "⏳" : "+"} Créer
                        </button>
                      </form>
                    </div>
                  </div>

                  {/* Liste */}
                  <div className="lg:col-span-3">
                    {bookings.length === 0 ? (
                      <div className="bg-gradient-to-br from-green-50 to-green-100 p-12 rounded-2xl border-2 border-green-200 text-center shadow-lg">
                        <p className="text-green-600 text-2xl font-bold">
                          📭 Aucune réservation
                        </p>
                        <p className="text-green-500 text-sm mt-2">
                          Créez-en une via le formulaire!
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {bookings.map((booking) => (
                          <div
                            key={booking.id}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:border-green-400 transition-all duration-300 p-6 border-2 border-transparent"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                              <div className="bg-emerald-50 p-3 rounded-lg min-w-0">
                                <p className="text-gray-500 text-xs font-bold">
                                  🏢 Salle
                                </p>
                                <p className="font-bold text-gray-900 text-sm break-words">
                                  {booking.room?.name || "N/A"}
                                </p>
                              </div>
                              <div className="bg-blue-50 p-3 rounded-lg min-w-0">
                                <p className="text-gray-500 text-xs font-bold">
                                  👤 Réservateur
                                </p>
                                <p className="font-bold text-gray-900 text-sm break-words">
                                  {booking.userName}
                                </p>
                              </div>
                              <div className="bg-orange-50 p-3 rounded-lg min-w-0">
                                <p className="text-gray-500 text-xs font-bold">
                                  ⏰ Début
                                </p>
                                <p className="text-xs font-bold text-gray-900 break-words">
                                  {new Date(booking.startTime).toLocaleString(
                                    "fr-FR",
                                  )}
                                </p>
                              </div>
                              <div className="bg-purple-50 p-3 rounded-lg min-w-0">
                                <p className="text-gray-500 text-xs font-bold">
                                  ⏱️ Fin
                                </p>
                                <p className="text-xs font-bold text-gray-900 break-words">
                                  {new Date(booking.endTime).toLocaleString(
                                    "fr-FR",
                                  )}
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => deleteBooking(booking.id)}
                              disabled={deletingId === booking.id}
                              className="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white py-2 rounded-lg font-semibold transition"
                            >
                              {deletingId === booking.id ? "⏳" : "❌"} Annuler
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <style>{`
        @keyframes slide-in {
          from { transform: translateX(400px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-slide-in { animation: slide-in 0.3s ease-out; }
      `}</style>
    </div>
  );
}

export default App;
