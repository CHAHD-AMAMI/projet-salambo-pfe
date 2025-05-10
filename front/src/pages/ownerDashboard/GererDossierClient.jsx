import React, { useEffect, useState } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { FaFolder } from "react-icons/fa";

// Create API instance with default config
const api = axios.create({
    baseURL: 'http://localhost:3001',
    withCredentials: true,
});

// Add authentication token to all requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Folder Icon Component
function FolderIcon() {
    return (
        <div className="mr-2.5" style={{ cursor: "pointer" }}>
            <svg
                width="27"
                height="25"
                viewBox="0 0 27 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="folder-icon"
            >
                <g clipPath="url(#clip0_folder)">
                    <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M25 8.06678H23.7179V5.58469C23.7179 4.90026 23.1429 4.34365 22.4359 4.34365H14.1026C13.9526 4.34365 13.8077 4.29277 13.6923 4.20031L10.0244 1.24104H2.5641C1.85705 1.24104 1.28205 1.79765 1.28205 2.48209V6.82574H25V8.06678H1.28205H0V2.48209C0 1.11322 1.15 0 2.5641 0H10.2564C10.4064 0 10.5513 0.0508828 10.6667 0.14334L14.3346 3.10261H22.4359C23.85 3.10261 25 4.21582 25 5.58469V8.06678Z"
                        fill="#5D5FEF"
                    />
                    <rect y="6" width="27" height="18" rx="2" fill="#A5A6F6" stroke="#5D5FEF" />
                </g>
                <defs>
                    <clipPath id="clip0_folder">
                        <rect width="27" height="25" fill="white" />
                    </clipPath>
                </defs>
            </svg>
        </div>
    );
}

// Edit Icon Component
function EditIcon() {
    return (
        <svg
            width="31"
            height="30"
            viewBox="0 0 31 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="edit-icon"
        >
            <circle opacity="0.1" cx="15.4683" cy="15" r="15" fill="#5D5FEF" />
            <path
                d="M18.2631 17.0901C18.4684 17.0902 18.6352 17.2944 18.6352 17.5452C18.6351 17.7964 18.4683 18.0001 18.2631 18.0002H16.1576C15.9525 17.9999 15.7856 17.7963 15.7855 17.5452C15.7855 17.2945 15.9525 17.0904 16.1576 17.0901H18.2631ZM15.4066 10.4251C15.7431 9.90445 16.3299 9.85697 16.8031 10.3108L17.3471 10.8313C17.57 11.0415 17.7181 11.3192 17.7689 11.6106C17.8275 11.9311 17.7652 12.2456 17.5893 12.5178L14.351 17.5676C14.2024 17.7969 13.983 17.926 13.7484 17.9309L12.4574 17.9504C12.3871 17.9504 12.3286 17.8929 12.3129 17.8118L12.0189 16.2776C11.9682 15.9958 12.0198 15.7042 12.1684 15.4797L14.4643 11.8967C14.5034 11.8396 14.5736 11.8308 14.6205 11.8733L15.5863 12.8001C15.6489 12.8622 15.7356 12.8954 15.8256 12.8811C16.0171 12.8523 16.1459 12.6417 16.1264 12.4172C16.1146 12.3028 16.0677 12.2076 16.0053 12.136C15.9858 12.117 15.0779 11.2385 15.0668 11.2278C15.0081 11.1705 14.9964 11.0656 15.0434 10.9944L15.4066 10.4251Z"
                fill="#5D5FEF"
            />
        </svg>
    );
}

// Delete Icon Component
function DeleteIcon() {
    return (
        <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="delete-icon"
        >
            <circle opacity="0.05" cx="15" cy="15" r="15" fill="#FF0000" />
            <path
                d="M17.7568 12.4229C17.8413 12.4229 17.9179 12.4679 17.9785 12.543C18.0349 12.6232 18.0629 12.7229 18.0547 12.8281C18.0537 12.8774 17.829 16.3109 17.7002 17.7578C17.6193 18.6475 17.1432 19.1873 16.4297 19.2021C15.8811 19.217 15.3444 19.2227 14.8164 19.2227C14.2559 19.2227 13.7078 19.217 13.1758 19.2021C12.4861 19.1822 12.0094 18.6326 11.9326 17.7578C11.8001 16.3057 11.5792 12.8768 11.5742 12.8281C11.5701 12.7229 11.5984 12.6232 11.6553 12.543C11.7113 12.4678 11.792 12.4229 11.877 12.4229H17.7568ZM15.6904 9C16.0651 9 16.4001 9.31509 16.4971 9.76465L16.5664 10.1387C16.6226 10.4424 16.8406 10.657 17.0918 10.6572H18.3281C18.4929 10.6572 18.6297 10.8224 18.6299 11.0322V11.2266C18.6299 11.4315 18.493 11.6016 18.3281 11.6016H11.3027C11.1374 11.6016 11 11.4315 11 11.2266V11.0322C11.0002 10.8224 11.1375 10.6572 11.3027 10.6572H12.5391C12.7899 10.657 13.008 10.4421 13.0645 10.1387L13.1299 9.79004C13.2305 9.31554 13.5608 9.00026 13.9395 9H15.6904Z"
                fill="#FF0000"
            />
        </svg>
    );
}

function GererDossierClient() {
    // States for data
    const [dossiers, setDossiers] = useState([]);
    const [templates, setTemplates] = useState([]);
    const [clients, setClients] = useState([]);
    const [oneToManyData, setOneToManyData] = useState({});
    
    // UI states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // Fetch data when component mounts
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                
                // Fetch dossiers
                const dossiersResponse = await api.get('/DossierClient');
                const dossiersData = dossiersResponse.data.dossiers || dossiersResponse.data;
                
                // Fetch templates
                const templatesResponse = await api.get('/ModeleDossier');
                const templatesData = templatesResponse.data.templates || templatesResponse.data;
                
                // Fetch groups to get the one-to-many relationship
                const groupsResponse = await api.get('/groupeDossiers');
                const groupsData = groupsResponse.data.groupes || groupsResponse.data;
                
                // We'll organize dossiers by group for a one-to-many view
                const dossiersByGroup = {};
                
                // Initialize groups with empty dossier arrays
                if (Array.isArray(groupsData)) {
                    groupsData.forEach(group => {
                        dossiersByGroup[group._id] = {
                            groupInfo: group,
                            dossiers: []
                        };
                    });
                }
                
                // Fill in dossiers for each group
                if (Array.isArray(dossiersData)) {
                    dossiersData.forEach(dossier => {
                        const groupId = dossier.groupeDossier?._id || dossier.groupeDossier;
                        if (groupId && dossiersByGroup[groupId]) {
                            dossiersByGroup[groupId].dossiers.push(dossier);
                        }
                    });
                }
                
                // Set state with fetched data
                setDossiers(Array.isArray(dossiersData) ? dossiersData : []);
                setTemplates(Array.isArray(templatesData) ? templatesData : []);
                
                // Also store the organized one-to-many view for potential use
                setOneToManyData(dossiersByGroup);
                
                setError(null);
            } catch (err) {
                console.error("Error fetching data:", err);
                setError("Erreur lors du chargement des données: " + (err.response?.data?.message || err.message));
                
                // Set fallback data if API fails
                if (dossiers.length === 0) {
                    setDossiers([
                        { 
                            _id: "1", 
                            name: "Dossier Client A", 
                            createdAt: new Date("2023-06-15"), 
                            groupeDossier: { name: "Documents Administratifs" },
                            templateId: "2",
                            clientEmail: "clientA@example.com" 
                        }
                    ]);
                }
                
                if (templates.length === 0) {
                    setTemplates([
                        { _id: "1", name: "Template Standard" },
                        { _id: "2", name: "Template Premium" },
                        { _id: "3", name: "Template Entreprise" },
                        { _id: "4", name: "Template Particulier" }
                    ]);
                }
            } finally {
                setLoading(false);
            }
        };
        
        fetchData();
    }, []);

    const handleCreateDossier = () => {
        navigate("/ajoutDossierClient");
    };

    const handleEdit = (dossierId) => {
        navigate(`/modifierDossier/${dossierId}`);
    };

    const handleDelete = async (dossierId) => {
        try {
            const result = await Swal.fire({
                title: 'Êtes-vous sûr?',
                text: "Cette action déplacera le dossier dans la corbeille.",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Oui, supprimer',
                cancelButtonText: 'Annuler'
            });
            
            if (result.isConfirmed) {
                setLoading(true);
                
                // Make API call to delete the dossier
                await api.delete(`/DossierClient/${dossierId}`);
                
                // Update local state
                setDossiers(dossiers.filter(d => d._id !== dossierId));
                
                Swal.fire(
                    'Supprimé!',
                    'Le dossier a été déplacé dans la corbeille.',
                    'success'
                );
            }
        } catch (err) {
            console.error("Erreur lors de la suppression:", err);
            Swal.fire(
                'Erreur',
                'Une erreur est survenue lors de la suppression: ' + (err.response?.data?.message || err.message),
                'error'
            );
        } finally {
            setLoading(false);
        }
    };

    const handleTemplateChange = async (dossierId, templateId) => {
        try {
            // Find template name for better UX
            const template = templates.find(t => t._id === templateId);
            
            // Confirmation before changing template
            const confirmed = await Swal.fire({
                title: 'Changer le modèle de dossier?',
                html: `
                    <p>Vous êtes sur le point de changer le modèle de ce dossier pour <strong>${template?.name || 'le nouveau modèle'}</strong>.</p>
                    <p>Cette action va:</p>
                    <ul class="text-left mt-2">
                        <li>• Créer une nouvelle structure de dossiers basée sur le nouveau modèle</li>
                        <li>• Tous les fichiers existants resteront dans le dossier</li>
                    </ul>
                `,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'Oui, changer le modèle',
                cancelButtonText: 'Annuler'
            });

            if (!confirmed.isConfirmed) return;

            // Make API call to update the template
            await api.put(`/DossierClient/${dossierId}`, {
                modeleDossier: templateId
            });

            // Update local state
            setDossiers(dossiers.map(dossier =>
                dossier._id === dossierId
                ? { ...dossier, templateId, modeleDossier: templateId }
                : dossier
            ));

            // Success message
            Swal.fire({
                icon: 'success',
                title: 'Modèle appliqué avec succès',
                text: 'Le modèle de dossier a été instancié pour ce client.',
                timer: 2000,
                showConfirmButton: false
            });
        } catch (err) {
            console.error("Erreur lors de la mise à jour du template:", err);
            Swal.fire({
                icon: 'error',
                title: 'Erreur',
                text: 'Une erreur est survenue lors de la mise à jour du template: ' + (err.response?.data?.message || err.message),
            });
        }
    };

    const handleDossierNameChange = async (dossierId, name) => {
        try {
            // Don't update if name is empty
            if (!name.trim()) return;
            
            setLoading(true);
            
            // Make API call to update the name
            await api.put(`/DossierClient/${dossierId}`, { name });
            
            // Update local state
            setDossiers(dossiers.map(dossier => 
                dossier._id === dossierId 
                    ? { ...dossier, name } 
                    : dossier
            ));
            
        } catch (err) {
            console.error("Erreur lors de la mise à jour du nom:", err);
            Swal.fire(
                'Erreur',
                'Une erreur est survenue lors de la mise à jour du nom: ' + (err.response?.data?.message || err.message),
                'error'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="overflow-hidden bg-zinc-100">
            <OwnerHeader />
            <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
                <div className="flex gap-5 max-md:flex-col">
                    <div className="w-[18%] max-md:ml-0 max-md:w-full">
                        <OwnerSidebar />
                    </div>
                    <section className="mt-3 mr-3 px-0 py-16 mx-auto my-0 max-w-none bg-white rounded-3xl shadow-[1px_2px_3px_rgba(93,95,239,0.4)] w-[1090px] max-md:px-0 max-md:py-10 max-md:max-w-[991px] max-md:w-[90%] max-sm:max-w-screen-sm">
                        <div className="flex flex-col items-start px-5 md:px-10 w-full">
                            <div className="flex items-center justify-between w-full mb-6">
                                <h1 className="text-2xl font-bold text-gray-800">Gérer Dossier Client</h1>
                                <div className="flex items-center">
                                    {loading && <div className="mr-4 w-5 h-5 border-t-2 border-b-2 border-blue-500 rounded-full animate-spin"></div>}
                                    <div className="relative w-64">
                                        <input
                                            type="text"
                                            placeholder="Recherche"
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                        <svg
                                            className="absolute right-3 top-2.5 w-5 h-5 text-gray-400"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            ></path>
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            {error && (
                                <div className="w-full p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
                                    {error}
                                </div>
                            )}

                            {dossiers.length > 0 ? (
                                <table className="w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-100">
                                            <th className="px-4 py-2 text-left text-gray-600 font-medium">Nom Dossier</th>
                                            <th className="px-4 py-2 text-left text-gray-600 font-medium">Email Client</th>
                                            <th className="px-4 py-2 text-left text-gray-600 font-medium">Date de Création</th>
                                            <th className="px-4 py-2 text-left text-gray-600 font-medium">Groupe Dossier</th>
                                            <th className="px-4 py-2 text-left text-gray-600 font-medium">Modèle</th>
                                            <th className="px-4 py-2 text-center text-gray-600 font-medium">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dossiers.map((dossier) => (
                                            <tr key={dossier._id} className="border-t border-gray-200">
                                                <td className="px-4 py-2">
                                                    <button
                                                        className="text-blue-500 hover:text-blue-700 focus:outline-none flex items-center"
                                                        onClick={() => navigate(`/folderView/${dossier._id}`)}
                                                        title="Voir la structure de dossiers"
                                                    >
                                                        <FaFolder className="mr-1" />
                                                        <span>{dossier.name}</span>
                                                    </button>
                                                </td>
                                                <td className="px-4 py-2 text-sm text-gray-600">
                                                    {dossier.email || dossier.clientEmail || "N/A"}
                                                </td>
                                                <td className="px-4 py-2">
                                                    {new Date(dossier.createdAt).toLocaleDateString("fr-FR")}
                                                </td>
                                                <td className="px-4 py-2">
                                                    {dossier.groupeDossier?.name || 
                                                    <span className="text-red-500 font-bold">Groupe requis</span>}
                                                </td>
                                                <td className="px-4 py-2">
                                                    <select
                                                        value={dossier.modeleDossier?._id || dossier.modeleDossier || ""}
                                                        onChange={(e) => handleTemplateChange(dossier._id, e.target.value)}
                                                        className="block w-full bg-white border border-gray-200 text-gray-700 py-1 px-2 rounded leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                                                    >
                                                        {templates.map((template) => (
                                                            <option key={template._id} value={template._id}>
                                                                {template.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </td>
                                                <td className="px-4 py-2">
                                                    <div className="flex items-center justify-center">
                                                        <button onClick={() => handleEdit(dossier._id)} className="ml-2.5">
                                                            <EditIcon />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="text-center text-gray-500 p-8">Aucun dossier trouvé.</div>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default GererDossierClient;