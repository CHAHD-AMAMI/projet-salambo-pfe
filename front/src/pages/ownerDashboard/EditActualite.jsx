import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditActualite = ({ onClose, refreshActualites }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        publicationDebut: "",
        publicationFin: "",
        includeCollaborators: false,
        description: "",
    });
    const [files, setFiles] = useState([]);

    useEffect(() => {
        const fetchActualite = async () => {
            try {
                const response = await axios.get(`http://localhost:3001/actualite/${id}`);
                const data = response.data;
                setFormData({
                    title: data.title || "",
                    publicationDebut: data.publicationDebut?.slice(0, 10) || "",
                    publicationFin: data.publicationFin?.slice(0, 10) || "",
                    includeCollaborators: data.includeCollaborators || false,
                    description: data.description || "",
                });
            } catch (error) {
                console.error("Error fetching actualité:", error);
                alert("Erreur lors du chargement de l'actualité.");
            }
        };

        fetchActualite();
    }, [id]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleFileChange = (e) => {
        setFiles(e.target.files);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const form = new FormData();
            for (let key in formData) {
                form.append(key, formData[key]);
            }
            for (let file of files) {
                form.append("files", file);
            }

            await axios.patch(`http://localhost:3001/actualite/${id}`, form, {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${token}`,
                },
            });

            alert("Actualité mise à jour avec succès !");
            if (refreshActualites) refreshActualites();
            if (onClose) onClose();
            navigate("/actualite");
        } catch (error) {
            console.error("Erreur lors de la mise à jour :", error);
            alert("Échec de la mise à jour de l'actualité.");
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-8 rounded-lg w-[700px] max-w-full">
                <h3 className="text-blue-600 text-lg font-semibold mb-6">Modifier l'actualité</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <input
                        type="text"
                        name="title"
                        placeholder="Titre de l'actualité"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full border-2 border-gray-300 rounded-md p-2"
                        required
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="date"
                            name="publicationDebut"
                            value={formData.publicationDebut}
                            onChange={handleChange}
                            className="border-2 border-gray-300 rounded-md p-2"
                            required
                        />
                        <input
                            type="date"
                            name="publicationFin"
                            value={formData.publicationFin}
                            onChange={handleChange}
                            className="border-2 border-gray-300 rounded-md p-2"
                            required
                        />
                    </div>
                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border-2 border-gray-300 rounded-md p-2 h-24"
                        required
                    ></textarea>
                    <div className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            name="includeCollaborators"
                            checked={formData.includeCollaborators}
                            onChange={handleChange}
                            className="w-4 h-4"
                        />
                        <label htmlFor="includeCollaborators">Inclure les collaborateurs</label>
                    </div>
                    <input
                        type="file"
                        name="files"
                        onChange={handleFileChange}
                        multiple
                        className="w-full"
                    />
                    <div className="flex justify-between pt-6">
                        <button
                            type="reset"
                            onClick={() => navigate("/actualite")}
                            className="bg-red-500 text-white font-semibold py-2 px-6 rounded hover:bg-red-600"
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            className="bg-blue-600 text-white font-semibold py-2 px-6 rounded hover:bg-blue-700"
                        >
                            Modifier
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditActualite;
