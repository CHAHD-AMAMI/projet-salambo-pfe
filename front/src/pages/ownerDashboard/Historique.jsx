import React from "react";
import { useNavigate } from "react-router-dom";

const data = [
  { nom: "Jean Dupont", action: "Connexion", date: "2024-06-01 09:12" },
  { nom: "Sophie Martin", action: "Ajout dossier", date: "2024-06-01 10:05" },
  { nom: "Ali Ben", action: "Suppression fichier", date: "2024-06-01 11:20" },
];

export default function Historique() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-14 bg-white flex items-center justify-between px-6 shadow border-b z-20">
        <div className="text-xl font-semibold text-gray-800">Historique</div>
        <div />
      </header>

      {/* Main Content */}
      <main className="pt-16 px-8 min-h-[calc(100vh-56px)]">
        {/* Bloc titre et actions */}
        <div className="flex items-center mb-8 bg-white rounded-lg shadow px-6 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center px-3 py-2 mr-6 bg-gray-100 hover:bg-gray-200 rounded-full shadow transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-blue-700 font-medium">Retour</span>
          </button>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Historique des actions</h1>
        </div>
        {/* Tableau */}
        <div className="overflow-x-auto rounded-lg shadow bg-white">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-4 py-3 font-semibold">Nom</th>
                <th className="px-4 py-3 font-semibold">Action</th>
                <th className="px-4 py-3 font-semibold">Date de l'action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{row.nom}</td>
                  <td className="px-4 py-3">{row.action}</td>
                  <td className="px-4 py-3">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}