import React from "react";
import { useNavigate } from "react-router-dom";

const deletedFiles = [
  {
    name: "240232 + METLIFE Commission Avril 2025",
    extension: "pdf",
    size: "652,68 Ko",
    client: "K PATRIMOINE ET FINANCE",
    date: "08/05/2025",
  },
  {
    name: "240231 + NORTIA Commissions Mars 2025",
    extension: "pdf",
    size: "497,77 Ko",
    client: "K PATRIMOINE ET FINANCE",
    date: "08/05/2025",
  },
  {
    name: "240229 + AXA VIE Commissions Février 2025",
    extension: "pdf",
    size: "561,87 Ko",
    client: "K PATRIMOINE ET FINANCE",
    date: "08/05/2025",
  },
  // ... Ajoute d'autres fichiers fictifs si besoin
];

function OwnerTrash() {
  const navigate = useNavigate();

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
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
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4a2 2 0 012 2v2H7V5a2 2 0 012-2zm3 5v6m-4-6v6" />
        </svg>
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Corbeille</h1>
      </div>
      <div className="overflow-x-auto rounded-lg shadow bg-white">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3"><input type="checkbox" /></th>
              <th className="px-4 py-3 font-semibold">Nom</th>
              <th className="px-4 py-3 font-semibold">Extension</th>
              <th className="px-4 py-3 font-semibold">Taille</th>
              <th className="px-4 py-3 font-semibold">Client</th>
              <th className="px-4 py-3 font-semibold">Date</th>
            </tr>
          </thead>
          <tbody>
            {deletedFiles.map((file, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3 text-blue-700 cursor-pointer">{file.name}</td>
                <td className="px-4 py-3">{file.extension}</td>
                <td className="px-4 py-3">{file.size}</td>
                <td className="px-4 py-3">{file.client}</td>
                <td className="px-4 py-3">{file.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OwnerTrash; 