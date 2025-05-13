import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../../index.css";
import Header from './Header';
import NavBar from './Navbar';
import axios from "axios";
import { useNavigate } from "react-router-dom";


// Composant FolderIcon
const FolderIcon = () => {
    return (
        
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#fbbf24" className="w-6 h-6">
            <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
            <path d="M6 12a2 2 0 012-2h8a2 2 0 012 2v2a2 2 0 01-2 2H8a2 2 0 01-2-2v-2z" />
        </svg>
    );
};

// Icônes
const FolderOpenIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-primary">
        <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9L10 6h7a2 2 0 0 1 2 2v1.5" />
    </svg>
);

const FolderPlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 text-primary">
        <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
        <line x1="12" x2="12" y1="10" y2="16" />
        <line x1="9" x2="15" y1="13" y2="13" />
    </svg>
);

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-gray-400">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
    </svg>
);

const PencilIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 mr-1">
        <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
        <path d="m15 5 4 4" />
    </svg>
);

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-gray-400">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);

// Composant SearchBar statique
const SearchBar = () => {
    return (
        <div className="relative w-full sm:w-80">
            <input
                type="text"
                placeholder="Nom du dossier"
                className="w-full pl-10 pr-4 py-2 rounded-md bg-gray-50 border-0 focus:ring-2 focus:ring-primary focus:outline-none shadow-sm transition-shadow duration-200"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon />
            </div>
        </div>
    );
};

// Composant FolderList dynamique
const FolderList = ({ dossiers }) => {
    const navigate = useNavigate();

    if (!dossiers.length) {
        return <div className="text-gray-500 p-4">Aucun dossier assigné.</div>;
    }

    return (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden transition-shadow duration-200 hover:shadow-md">
            {/* List Header */}
            <div className="sticky top-0 grid grid-cols-5 gap-4 px-6 py-3 border-b border-gray-100 bg-white z-10">
                <div className="text-sm font-medium text-gray-500">Nom dossier</div>
                <div className="text-sm font-medium text-gray-500">Groupe</div>
                <div className="text-sm font-medium text-gray-500">Statut</div>
                <div className="text-sm font-medium text-gray-500">Email</div>
                <div className="text-sm font-medium text-gray-500">Actions</div>
            </div>
            {/* List Items */}
            {dossiers.map((folder) => (
                <div
                    key={folder._id}
                    className="transition-all duration-200 hover:bg-gray-50 border-b border-gray-100 last:border-0 grid grid-cols-5 gap-4 px-6 py-4"
                >
                    <div className="flex items-center gap-3">
                        <div className="text-amber-400 w-6 h-6 flex-shrink-0 transition-transform duration-200 hover:scale-110 cursor-pointer"
                            onClick={() => navigate(`/collaborateur/folder/${folder._id}`)}
                        >
                            <FolderIcon />
                        </div>
                        <span
                            className="text-gray-900 font-medium cursor-pointer hover:underline"
                            onClick={() => navigate(`/collaborateur/folder/${folder._id}`)}
                        >
                            {folder.name}
                        </span>
                    </div>
                    <div className="text-gray-800">
                        <span className="px-2 py-1 rounded-full bg-gray-100 text-xs font-medium">
                            {folder.groupeDossier?.name || "Sans groupe"}
                        </span>
                    </div>
                    <div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            folder.stat === "terminé" ? "bg-green-100 text-green-700" :
                            folder.stat === "en cours" ? "bg-yellow-100 text-yellow-700" :
                            folder.stat === "en attente" ? "bg-gray-100 text-gray-700" :
                            "bg-blue-100 text-blue-700"
                        }`}>
                            {folder.stat}
                        </span>
                    </div>
                    <div>
                        <span className="text-xs text-gray-500">{folder.email}</span>
                    </div>
                    <div>
                        <button
                            className="inline-flex items-center justify-center text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none h-9 px-3 rounded-md hover:bg-accent hover:text-accent-foreground text-gray-500 hover:text-blue-500"
                        >
                            <PencilIcon />
                            Modifier
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

// Composant principal statique
function Dossier() {
    // Get the token from localStorage
    const token = localStorage.getItem("token");
    let collaborateurId = null;

    console.log("[DEBUG] Token in localStorage:", token);

    if (token) {
        try {
            const payload = token.split('.')[1];
            const decoded = JSON.parse(atob(payload));
            console.log("[DEBUG] Decoded JWT payload:", decoded);
            collaborateurId = decoded.userId;
            console.log("[DEBUG] collaborateurId:", collaborateurId);
        } catch (e) {
            console.error("Invalid token", e);
        }
    } else {
        console.warn("[DEBUG] No token found in localStorage");
    }

    const [dossiers, setDossiers] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDossiers = async () => {
            if (!collaborateurId) {
                console.warn("[DEBUG] No collaborateurId found, skipping fetch");
                setLoading(false);
                return;
            }
            try {
                const res = await axios.get(
                    `http://localhost:4000/affectations/collaborateur/${collaborateurId}`
                );
                console.log("[DEBUG] API response:", res.data);
                if (res.data && res.data.success && Array.isArray(res.data.dossiers)) {
                    setDossiers(res.data.dossiers);
                } else {
                    setDossiers([]);
                }
            } catch (err) {
                console.error("[DEBUG] Error fetching dossiers:", err);
                setDossiers([]);
            } finally {
                setLoading(false);
            }
        };
        fetchDossiers();
    }, [collaborateurId]);

    return (
        <div>
            <Header />
            <NavBar />
            <div className="bg-white font-sans min-h-screen">
                <div className="max-w-5xl mx-auto p-4 sm:p-6 md:p-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-semibold flex items-center gap-2 text-gray-900">
                            <FolderPlusIcon />
                            Mes dossiers
                        </h1>
                    </div>
                    {/* Search and Actions */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                        <SearchBar />
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <UsersIcon />
                            <span>{/* Optionally show group count here */}</span>
                        </div>
                    </div>
                    {/* Folder List */}
                    {loading ? (
                        <div>Chargement...</div>
                    ) : (
                        <FolderList dossiers={dossiers} />
                    )}
                </div>
            </div>
        </div>
    );
}

// Rendu de l'application statique
createRoot(document.getElementById("root")).render(<Dossier/>);

export default Dossier;