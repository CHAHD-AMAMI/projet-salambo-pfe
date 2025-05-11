"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate } from "react-router-dom";

// Icon Components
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
                    <path
                        d="M25 8.06678H23.7179V5.58469C23.7179 4.90026 23.1429 4.34365 22.4359 4.34365H14.1026C13.9526 4.34365 13.8077 4.29277 13.6923 4.20031L10.0244 1.24104H2.5641C1.85705 1.24104 1.28205 1.79765 1.28205 2.48209V6.82574H25V8.06678H1.28205H0V2.48209C0 1.11322 1.15 0 2.5641 0H10.2564C10.4064 0 10.5513 0.0508828 10.6667 0.14334L14.3346 3.10261H22.4359C23.85 3.10261 25 4.21582 25 5.58469V8.06678Z"
                        stroke="white"
                        strokeWidth="0.2"
                    />
                    <rect
                        y="6"
                        width="27"
                        height="18"
                        rx="2"
                        fill="#A5A6F6"
                        stroke="#5D5FEF"
                    />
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
            <circle
                opacity="0.1"
                cx="15.4683"
                cy="15"
                r="15"
                fill="#5D5FEF"
            />
            <path
                d="M18.2631 17.0901C18.4684 17.0902 18.6352 17.2944 18.6352 17.5452C18.6351 17.7964 18.4683 18.0001 18.2631 18.0002H16.1576C15.9525 17.9999 15.7856 17.7963 15.7855 17.5452C15.7855 17.2945 15.9525 17.0904 16.1576 17.0901H18.2631ZM15.4066 10.4251C15.7431 9.90445 16.3299 9.85697 16.8031 10.3108L17.3471 10.8313C17.57 11.0415 17.7181 11.3192 17.7689 11.6106C17.8275 11.9311 17.7652 12.2456 17.5893 12.5178L14.351 17.5676C14.2024 17.7969 13.983 17.926 13.7484 17.9309L12.4574 17.9504C12.3871 17.9504 12.3286 17.8929 12.3129 17.8118L12.0189 16.2776C11.9682 15.9958 12.0198 15.7042 12.1684 15.4797L14.4643 11.8967C14.5034 11.8396 14.5736 11.8308 14.6205 11.8733L15.5863 12.8001C15.6489 12.8622 15.7356 12.8954 15.8256 12.8811C16.0171 12.8523 16.1459 12.6417 16.1264 12.4172C16.1146 12.3028 16.0677 12.2076 16.0053 12.136C15.9858 12.117 15.0779 11.2385 15.0668 11.2278C15.0081 11.1705 14.9964 11.0656 15.0434 10.9944L15.4066 10.4251Z"
                fill="#5D5FEF"
            />
        </svg>
    );
}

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
            <circle
                opacity="0.05"
                cx="15"
                cy="15"
                r="15"
                fill="#FF0000"
            />
            <path
                d="M17.7568 12.4229C17.8413 12.4229 17.9179 12.4679 17.9785 12.543C18.0349 12.6232 18.0629 12.7229 18.0547 12.8281C18.0537 12.8774 17.829 16.3109 17.7002 17.7578C17.6193 18.6475 17.1432 19.1873 16.4297 19.2021C15.8811 19.217 15.3444 19.2227 14.8164 19.2227C14.2559 19.2227 13.7078 19.217 13.1758 19.2021C12.4861 19.1822 12.0094 18.6326 11.9326 17.7578C11.8001 16.3057 11.5792 12.8768 11.5742 12.8281C11.5701 12.7229 11.5984 12.6232 11.6553 12.543C11.7113 12.4678 11.792 12.4229 11.877 12.4229H17.7568ZM15.6904 9C16.0651 9 16.4001 9.31509 16.4971 9.76465L16.5664 10.1387C16.6226 10.4424 16.8406 10.657 17.0918 10.6572H18.3281C18.4929 10.6572 18.6297 10.8224 18.6299 11.0322V11.2266C18.6299 11.4315 18.493 11.6016 18.3281 11.6016H11.3027C11.1374 11.6016 11 11.4315 11 11.2266V11.0322C11.0002 10.8224 11.1375 10.6572 11.3027 10.6572H12.5391C12.7899 10.657 13.008 10.4421 13.0645 10.1387L13.1299 9.79004C13.2305 9.31554 13.5608 9.00026 13.9395 9H15.6904Z"
                fill="#FF0000"
            />
        </svg>
    );
}

function SortIcon() {
    return (
        <div className="ml-1.5">
            <svg
                width="6"
                height="9"
                viewBox="0 0 6 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="sort-icon"
            >
                <path
                    d="M1.08711 4L4.91289 4C5.34007 4 5.57052 3.49894 5.29252 3.1746L3.37963 0.942899C3.18008 0.710094 2.81992 0.710094 2.62037 0.942899L0.707482 3.1746C0.429479 3.49894 0.659934 4 1.08711 4Z"
                    fill="#5D5FEF"
                />
                <path
                    d="M4.91289 5H1.08711C0.659934 5 0.429479 5.50106 0.707482 5.8254L2.62037 8.0571C2.81992 8.28991 3.18008 8.28991 3.37963 8.0571L5.29252 5.8254C5.57052 5.50106 5.34007 5 4.91289 5Z"
                    fill="#A5A6F6"
                />
            </svg>
        </div>
    );
}

// Sub-components
function ArborescenceHeader() {
    return (
        <header className="flex justify-between items-center px-5 py-0 max-md:flex-col max-md:items-start max-sm:px-2.5 max-sm:py-0">
            <h1 className="relative pb-2.5 text-base font-medium text-blue-700">
            Modèles d'arborescence
            </h1>
         
        </header>
    );
}

function CreateButton() {
    const navigate = useNavigate();
    return (
        <div className="flex justify-center mx-0 my-5 max-md:mx-0 max-md:my-2.5 max-sm:mx-0 max-sm:my-1.5">
            <button
                onClick={() => navigate("/createModele")}
                className="px-12 py-3.5 text-lg font-bold text-center text-white bg-indigo-600 rounded-2xl max-md:px-8 max-md:py-2.5 max-sm:px-5 max-sm:py-2"
            >
                + Créer Un Nouveau Modèle D'arborescence
            </button>
        </div>
    );
}

function TableHeader() {
    return (
        <div className="flex justify-between items-center px-5 py-0 border-b border-solid border-b-gray-100 max-md:flex-col max-md:items-start max-sm:px-2.5 max-sm:py-0">
            <div className="text-sm text-zinc-500">Nom Arbolescence</div>
            <div className="text-sm text-zinc-500 pr-60 PL-20">
                <span>Date De Creation</span>
         
            </div>
        </div>
    );
}

function EditModal({ isOpen, onClose, onSave, initialName }) {
    const [name, setName] = useState(initialName);

    const handleSave = () => {
        if (name.trim()) {
            onSave(name);
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                <h2 className="text-lg font-bold mb-4">Modifier le Nom</h2>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2 border rounded mb-4"
                    placeholder="Nouveau nom"
                />
                <div className="flex justify-end gap-2">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 rounded"
                    >
                        Annuler
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-indigo-600 text-white rounded"
                    >
                        Enregistrer
                    </button>
                </div>
            </div>
        </div>
    );
}

function ArborescenceItem({ id, name, date, onDelete, onEdit }) {
    const navigate = useNavigate();
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const handleFolderClick = () => {
        console.log("Folder clicked:", id);
        navigate(`/modeleView/${id}`);
    };

    const handleDeleteClick = () => {
        if (window.confirm("Voulez-vous vraiment supprimer ce modèle ? Il sera placé dans la corbeille.")) {
            onDelete(id);
        }
    };

    const handleEditClick = () => {
        setIsEditModalOpen(true);
    };

    const handleSaveEdit = (newName) => {
        onEdit(id, newName);
    };

    return (
        <>
            <article className="flex items-center px-5 py-2.5 mb-2.5 bg-white rounded-md border border-solid border-slate-200 max-md:flex-col max-md:items-start max-sm:px-2.5 max-sm:py-2">
                <button
                    onClick={handleFolderClick}
                    className="mr-2.5 focus:outline-none"
                    style={{ background: "none", border: "none", cursor: "pointer" }}
                >
                    <FolderIcon />
                </button>
                <h2 className="mr-auto text-sm text-amber-500">{name}</h2>
                <time className="mr-5 pr-10 text-sm text-zinc-700">{date}</time>
                <div className="flex items-center">
                    <button onClick={handleEditClick} className="ml-2.5">
                        <EditIcon />
                    </button>
                    <button onClick={handleDeleteClick} className="ml-2.5">
                        <DeleteIcon />
                    </button>
                </div>
            </article>
            <EditModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onSave={handleSaveEdit}
                initialName={name}
            />
        </>
    );
}

// Main component
function GererModele() {
    const [models, setModels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch models from the backend
    useEffect(() => {
        const fetchModels = async () => {
            try {
                const response = await axios.get("http://localhost:4000/ModeleDossier", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });
                
                console.log("Réponse API:", response.data);
                
                // Vérifier la structure de la réponse et extraire les données correctement
                if (response.data) {
                    // La structure peut être { data: [...] } ou directement un tableau
                    const modelesData = response.data.data || response.data;
                    setModels(Array.isArray(modelesData) ? modelesData : []);
                    console.log("Modèles extraits:", modelesData);
                } else {
                    setModels([]);
                }
                
                setLoading(false);
            } catch (err) {
                console.error("Error fetching models:", err);
                setError("Erreur lors du chargement des modèles.");
                setLoading(false);
            }
        };

        fetchModels();
    }, []);

    // Handle delete model
    const handleDeleteModel = async (id) => {
        try {
            await axios.delete(`http://localhost:4000/ModeleDossier/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            });
            setModels(models.filter((model) => model._id !== id));
        } catch (err) {
            console.error("Error deleting model:", err);
            setError("Erreur lors de la suppression du modèle.");
        }
    };

    // Handle edit model
    const handleEditModel = async (id, newName) => {
        try {
            const response = await axios.put(
                `http://localhost:4000/ModeleDossier/${id}`,
                { name: newName },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );
            setModels(
                models.map((model) =>
                    model._id === id ? { ...model, name: response.data.name } : model
                )
            );
        } catch (err) {
            console.error("Error updating model:", err);
            setError("Erreur lors de la modification du modèle.");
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
                        <ArborescenceHeader />
                        <CreateButton />
                        <TableHeader />
                        <div className="p-5">
                            {loading ? (
                                <div className="text-center text-gray-500">Chargement...</div>
                            ) : error ? (
                                <div className="text-center text-red-500">{error}</div>
                            ) : models.length > 0 ? (
                                models.map((model) => (
                                    <ArborescenceItem
                                        key={model._id}
                                        id={model._id}
                                        name={model.name}
                                        date={new Date(model.createdAt).toLocaleDateString("fr-FR")}
                                        onDelete={handleDeleteModel}
                                        onEdit={handleEditModel}
                                    />
                                ))
                            ) : (
                                <div className="text-center text-gray-500">Aucun modèle trouvé.</div>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default GererModele;