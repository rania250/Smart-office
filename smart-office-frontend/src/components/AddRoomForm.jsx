import { useState } from "react";

const API_BASE_URL = "http://localhost:8082/api";

export default function AddRoomForm({ onRoomAdded }) {
  const [formData, setFormData] = useState({
    name: "",
    capacity: "",
    equipment: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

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
    if (!formData.name.trim()) {
      setError("Le nom de la salle est obligatoire");
      setLoading(false);
      return;
    }

    if (!formData.capacity || formData.capacity < 1) {
      setError("La capacité doit être un nombre positif");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/rooms`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          capacity: parseInt(formData.capacity),
          equipment: formData.equipment,
        }),
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la création de la salle");
      }

      setSuccess(true);
      setFormData({ name: "", capacity: "", equipment: "" });

      // Masquer le message de succès après 3 secondes
      setTimeout(() => setSuccess(false), 3000);

      // Appeler le callback pour rafraîchir la liste
      onRoomAdded();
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
      className="bg-white rounded-lg shadow-md p-6 max-w-md"
    >
      <h3 className="text-xl font-bold text-gray-800 mb-4">
        Ajouter une Salle
      </h3>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-lg mb-4">
          ✓ Salle créée avec succès !
        </div>
      )}

      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-2">
          Nom de la salle
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ex: Salle de réunion A"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-2">Capacité</label>
        <input
          type="number"
          name="capacity"
          value={formData.capacity}
          onChange={handleChange}
          placeholder="Ex: 10"
          min="1"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 font-medium mb-2">
          Équipements (optionnel)
        </label>
        <input
          type="text"
          name="equipment"
          value={formData.equipment}
          onChange={handleChange}
          placeholder="Ex: Projecteur, Tableau blanc, Climatisation"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition"
      >
        {loading ? "Création en cours..." : "+ Créer la salle"}
      </button>
    </form>
  );
}
