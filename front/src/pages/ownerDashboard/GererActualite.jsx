import React, { useEffect, useState } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

// Header
function ActualiteListHeader() {
    return (
        <header className="mt-1.5 text-base text-blue-700">
            <h1>Liste des actualités</h1>
            <div className="flex shrink-0 mt-2 bg-blue-700 rounded-xl h-[3px] w-[130px]" />
        </header>
    );
}

// Button pour créer une actualité
function CreateActualiteButton() {
    const navigate = useNavigate();
    return (
        <button
            onClick={() => navigate("/createActualite")}
            className="px-5 py-3.5 ml-auto text-lg text-white bg-blue-700 rounded-2xl hover:bg-blue-800"
        >
            + créer une actualité
        </button>
    );
}

// Une ligne du tableau
function ActualiteTableRow({ actualite, onDelete }) {
    const navigate = useNavigate();

    const handleEdit = () => navigate(`/EditActualite/${actualite._id}`);
    

    const handleDelete = async () => {
        const result = await Swal.fire({
            title: "Supprimer ?",
            text: `Voulez-vous vraiment supprimer : ${actualite.title} ?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Oui",
            cancelButtonText: "Annuler",
        });

        if (result.isConfirmed) {
            try {
                await axios.delete(`http://localhost:4000/actualite/${actualite._id}`);
                onDelete(actualite._id);
                Swal.fire("Supprimée", "L’actualité a été supprimée.", "success");
            } catch (err) {
                Swal.fire("Erreur", "Échec de suppression", "error");
            }
        }
    };

    return (
        <tr className="border-b border-gray-200">
            <td className="p-4">{actualite.title}</td>
            <td className="p-4">
                {actualite.publicationDebut?.slice(0, 10)} - {actualite.publicationFin?.slice(0, 10)}
            </td>
            <td className="p-4">{actualite.includeCollaborators ? "Oui" : "Non"}</td>
            <td className="p-4 space-x-2">
                
                <button onClick={handleEdit} className="px-3 py-2 bg-blue-700 text-white rounded hover:bg-blue-800">
                    Modifier
                </button>
                <button onClick={handleDelete} className="px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                    Supprimer
                </button>
            </td>
        </tr>
    );
}

// Le tableau complet
function ActualiteTable() {
    const [actualites, setActualites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchActualites = async () => {
            try {
                const response = await axios.get("http://localhost:4000/actualite");
                setActualites(response.data);
            } catch (err) {
                console.error("Erreur lors du chargement des actualités :", err);
            } finally {
                setLoading(false);
            }
        };

        fetchActualites();
    }, []);

    const handleDelete = (id) => {
        setActualites((prev) => prev.filter((item) => item._id !== id));
    };

    if (loading) return <p>Chargement...</p>;
    if (!actualites.length) return <p>Aucune actualité trouvée.</p>;

    return (
        <table className="mt-8 w-full border-collapse text-left">
            <thead>
                <tr className="text-base text-blue-700 border-b-2 border-blue-700">
                    <th className="p-4">Titre</th>
                    <th className="p-4">Période de publication</th>
                    <th className="p-4">Visible par collaborateurs</th>
                    <th className="p-4">Actions</th>
                </tr>
            </thead>
            <tbody>
                {actualites.map((a) => (
                    <ActualiteTableRow key={a._id} actualite={a} onDelete={handleDelete} />
                ))}
            </tbody>
        </table>
    );
}

// Page principale
function GererActualite() {
    return (
        <div className="overflow-hidden bg-zinc-100">
            <OwnerHeader />
            <div className="z-10 w-full max-w-[1386px] mx-auto">
                <div className="flex gap-5 max-md:flex-col">
                    <div className="w-[18%]">
                        <OwnerSidebar />
                    </div>
                    <section className="mr-3 flex flex-col px-10 pt-8 pb-10 mt-10 w-full bg-white rounded-3xl max-md:px-5">
                        <div className="flex justify-between items-start">
                            <ActualiteListHeader />
                            <CreateActualiteButton />
                        </div>
                        <ActualiteTable />
                    </section>
                </div>
            </div>
        </div>
    );
}

export default GererActualite;
