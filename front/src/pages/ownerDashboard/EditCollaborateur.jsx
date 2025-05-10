"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";

const EditCollaborateur = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    telephone: "",
    fonction: "",
    login: "",
    avatar: "",
    password: "", // Initialize as empty to indicate no change
  });

  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (userId) {
      fetchCollaborateur();
      fetchDecryptedPassword();
    }
  }, [userId]);

  const fetchCollaborateur = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/users/user/${userId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const user = res.data.user;
      console.log("Données récupérées :", user);
      setFormData((prev) => ({
        ...prev,
        name: user.name || "",
        lastName: user.lastName || "",
        email: user.email || "",
        telephone: user.telephone || "",
        fonction: user.fonction || "",
        login: user.login || "",
        avatar: user.avatar || "",
      }));

      // Set avatar preview
      if (user.avatar) {
        setPreview(
          user.avatar.startsWith("http")
            ? user.avatar
            : `http://localhost:4000${user.avatar}`
        );
      } else {
        setPreview("/default-avatar.jpg");
      }
    } catch (error) {
      console.error("Erreur lors du chargement :", error);
      alert("Impossible de récupérer les informations du collaborateur.");
    }
  };

  const fetchDecryptedPassword = async () => {
    try {
      // Tentative de récupération du mot de passe déchiffré
      const res = await axios.get(
        `http://localhost:4000/users/user/${userId}/password`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setFormData((prev) => ({ ...prev, password: res.data.password || "" }));
    } catch (error) {
      console.error("Erreur fetch decrypted password:", error);
      // Continuer sans password, ne pas bloquer le formulaire
      console.log("Impossible de récupérer le mot de passe déchiffré. L'utilisateur devra saisir un nouveau mot de passe s'il souhaite le modifier.");
      // Ne pas modifier le password dans formData, il restera vide
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Token manquant. Veuillez vous reconnecter.");
        navigate("/login");
        return;
      }

      // Essayons avec seulement le nom et prénom pour tester
      const ultraMinimalPayload = {
        name: formData.name,
        lastName: formData.lastName
      };
      
      console.log("Test avec payload ultra-minimal:", ultraMinimalPayload);
      
      // Test avec méthode PATCH au lieu de PUT (parfois cela aide)
      const response = await axios({
        method: 'patch', // Essayer avec PATCH au lieu de PUT
        url: `http://localhost:4000/users/user/${userId}`,
        data: ultraMinimalPayload,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 15000
      });
      
      console.log("Réponse du serveur:", response.data);
      alert("Mise à jour réussie!");
      navigate("/collaborateurs");
    } catch (error) {
      console.error("Erreur détaillée:", error);
      
      // Afficher les détails complets de l'erreur pour debug
      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Headers:", error.response.headers);
        console.log("Data:", error.response.data);
        
        alert(`Erreur ${error.response.status}. Voir console pour détails.`);
      } else {
        alert(`Erreur: ${error.message}`);
      }

      // CONSEIL: Affichez cette information à l'équipe backend
      console.log("IMPORTANT: Pour résoudre l'erreur 500, l'équipe backend doit vérifier:");
      console.log("1. Les logs de serveur au moment exact de cette erreur");
      console.log("2. Les validations sur le modèle User");
      console.log("3. Les middlewares d'authentification");
      console.log("4. Le format des données attendues dans controller.updateUser");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-zinc-100 min-h-screen overflow-hidden">
      <OwnerHeader />
      <div className="flex max-w-[1386px] mx-auto mt-6 gap-5 px-3 max-md:flex-col">
        <div className="w-[18%] max-md:w-full">
          <OwnerSidebar />
        </div>

        <section className="w-full bg-white p-8 rounded-3xl shadow-md">
          <h2 className="text-2xl font-bold text-blue-700 mb-6">
            Modifier un collaborateur
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nom + Prénom */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Nom *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-md"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Prénom *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-md"
                />
              </div>
            </div>
            {/* Fonction */}
            <div>
              <label
                htmlFor="fonction"
                className="block mb-1 text-sm font-medium text-gray-700"
              >
                Fonction *
              </label>
              <select
                name="fonction"
                required
                value={formData.fonction}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md"
              >
                <option value="">Sélectionner une fonction *</option>
                <option value="Comptable">Comptable</option>
                <option value="Fiscaliste">Fiscaliste</option>
                <option value="Intégrateur">Intégrateur</option>
                <option value="Consultant-PAE">Consultant Paie</option>
              </select>
            </div>
            {/* Email + Téléphone */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-md"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Téléphone *
                </label>
                <input
                  type="tel"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-md"
                />
              </div>
            </div>
            {/* Login + Password */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Login *
                </label>
                <input
                  type="text"
                  name="login"
                  value={formData.login}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border rounded-md"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Mot de passe
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Entrez un nouveau mot de passe ou laissez tel quel"
                  className="w-full p-3 border rounded-md"
                />
              </div>
            </div>
            {/* Avatar */}
            <div className="mt-4">
              <label
                htmlFor="avatar"
                className="block mb-1 text-sm font-medium text-gray-700"
              >
                Avatar (optionnel)
              </label>
              <div className="flex items-center space-x-4">
                {preview && (
                  <div className="w-20 h-20 relative rounded-full overflow-hidden">
                    <img
                      src={preview}
                      alt="Avatar preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div>
                  <input
                    id="avatarInput"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <label
                    htmlFor="avatarInput"
                    className="cursor-pointer bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-2 px-4 rounded-md inline-block"
                  >
                    {preview ? "Changer l'image" : "Sélectionner une image"}
                  </label>
                </div>
              </div>
            </div>
            {/* Boutons */}
            <div className="flex justify-between pt-6">
              <button
                type="button"
                className="bg-red-500 text-white font-semibold py-2 px-6 rounded hover:bg-red-600"
                onClick={() => navigate("/collaborateurs")}
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-700 text-white font-semibold py-3 px-6 rounded hover:bg-blue-800"
              >
                {loading ? "Mise à jour..." : "Mettre à jour"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

export default EditCollaborateur;