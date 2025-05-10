import React, { useState, useEffect } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";

function AffectationCollaborateur() {
  const [collaborateurs, setCollaborateurs] = useState([]);
  const [selectedCollaborateur, setSelectedCollaborateur] = useState("");
  const [fonction, setFonction] = useState("");
  const [clientName, setClientName] = useState("");
  const [groupeDossierName, setGroupeDossierName] = useState("");

  // Fetch collaborateurs from the backend
  useEffect(() => {
    const fetchCollaborateurs = async () => {
      try {
        const response = await axios.get("http://localhost:3001/users/collaborateurs");
        if (response.data && Array.isArray(response.data.collaborateurs)) {
          console.log('Collaborateurs:', response.data.collaborateurs); // Log for debugging
          setCollaborateurs(response.data.collaborateurs);
        } else {
          console.error("Unexpected response format:", response.data);
          setCollaborateurs([]);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des collaborateurs :", error);
        setCollaborateurs([]);
      }
    };

    fetchCollaborateurs();
  }, []);

  // Handle collaborateur selection
  const handleCollaborateurChange = (e) => {
    const collaborateurId = e.target.value;
    setSelectedCollaborateur(collaborateurId);

    // Find the selected collaborateur and set their fonction
    const collaborateur = collaborateurs.find((c) => c._id === collaborateurId);
    if (collaborateur) {
      console.log('Selected Collaborateur:', collaborateur); // Log selected collaborator
      setFonction(collaborateur.fonction || ""); // Fallback to empty string if fonction is missing
    } else {
      setFonction("");
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form inputs
    if (!selectedCollaborateur || !clientName.trim() || !groupeDossierName.trim() || !fonction) {
      alert("Veuillez remplir tous les champs : collaborateur, fonction, nom du client, et groupe de client.");
      return;
    }

    const collaborateur = collaborateurs.find((c) => c._id === selectedCollaborateur);
    if (!collaborateur) {
      alert("Collaborateur invalide. Veuillez sélectionner un collaborateur valide.");
      return;
    }

    const payload = {
      collaborateurName: collaborateur.name,
      fonction: fonction,
      dossierNames: [clientName.trim()],
      groupeDossierName: groupeDossierName.trim(),
    };
    console.log('Payload:', payload); // Log payload for debugging

    try {
      const response = await axios.post("http://localhost:3001/affectations/assign", payload);
      alert("Collaborateur assigné avec succès !");
      console.log("Response:", response.data);
      
      // Reset form fields after success
      setSelectedCollaborateur("");
      setFonction("");
      setClientName("");
      setGroupeDossierName("");
    } catch (error) {
      console.error("Erreur lors de l'affectation :", error.response?.data); // Log detailed error
      alert(error.response?.data?.message || "Erreur lors de l'affectation.");
    }
  };

  return (
    <div className="overflow-hidden bg-zinc-100 min-h-screen">
      <OwnerHeader />
      <div className="flex max-w-[1386px] mx-auto pt-8 gap-5 max-md:flex-col">
        {/* Sidebar */}
        <div className="w-[18%] max-md:w-full">
          <OwnerSidebar />
        </div>
        {/* Formulaire centré */}
        <section className="mt-0 mr-3 w-[90%] max-md:w-full bg-white rounded-xl shadow p-6">
          <div className="w-full max-w-3xl bg-white rounded-2xl shadow p-10 mx-auto border border-gray-200">
            <nav className="mb-8">
              <span className="text-blue-700 font-medium text-lg border-b-2 border-blue-700 pb-1">
                Affectation du collaborateur au dossier client:
              </span>
            </nav>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 mt-0 mr-0"
            >
              <div className="flex flex-col">
                <label className="mb-2 text-gray-700 font-medium">Nom du collaborateur:</label>
                <select
                  value={selectedCollaborateur}
                  onChange={handleCollaborateurChange}
                  className="rounded-lg border border-gray-200 px-4 py-2 bg-gray-50 text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
                >
                  <option value="">Sélectionnez un collaborateur</option>
                  {Array.isArray(collaborateurs) &&
                    collaborateurs.map((collaborateur) => (
                      <option key={collaborateur._id} value={collaborateur._id}>
                        {collaborateur.name}
                      </option>
                    ))}
                </select>
              </div>
              <div className="flex flex-col">
                <label className="mb-2 text-gray-700 font-medium">Fonction:</label>
                <input
                  type="text"
                  value={fonction}
                  disabled
                  className="rounded-lg border border-gray-200 px-4 py-2 bg-gray-50 text-blue-700 focus:outline-none"
                  placeholder="Fonction"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-2 text-gray-700 font-medium">Nom du dossier client:</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="rounded-lg border border-gray-200 px-4 py-2 bg-gray-50 text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  placeholder="foulen ben foulen"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-2 text-gray-700 font-medium">Groupe de client:</label>
                <input
                  type="text"
                  value={groupeDossierName}
                  onChange={(e) => setGroupeDossierName(e.target.value)}
                  className="rounded-lg border border-gray-200 px-4 py-2 bg-gray-50 text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  placeholder="loook"
                />
              </div>
              <div className="flex justify-center mt-10 md:col-span-2">
                <button
                onClick={() => navigate("/affectationCollaborateur")}
                  type="submit"
                  className="w-60 py-3 rounded-lg bg-blue-700 text-white font-semibold text-lg hover:bg-blue-800 transition-all shadow"
                >
                  Affecter
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AffectationCollaborateur;