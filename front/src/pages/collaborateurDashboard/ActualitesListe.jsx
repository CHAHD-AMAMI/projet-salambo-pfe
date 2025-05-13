import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';
import NavBar from './Navbar';


const ActualitesList = () => {
    const [actualites, setActualites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchActualites = async () => {
            try {
                const response = await axios.get('http://localhost:4000/actualite/');
                setActualites(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Erreur lors du chargement des actualités', error);
                setError('Impossible de charger les actualités.');
                setLoading(false);
            }
        };

        fetchActualites();
    }, []);

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex justify-center items-center">
                <p className="text-lg font-medium text-gray-600">Chargement...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex justify-center items-center">
                <p className="text-lg font-medium text-red-500">{error}</p>
            </div>
        );
    }

    return (
        <div>
            <Header />
            <NavBar />

            <div className="min-h-screen bg-gray-100 p-6">
                <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center space-x-3">
                            <Link
                                to="/collaborateur"
                                className="text-blue-600 hover:text-blue-800 text-2xl transition"
                                title="Retour"
                            >
                                ←
                            </Link>

                            <h2 className="text-3xl font-bold text-blue-700">📢 Liste des Actualités</h2>
                        </div>
                    </div>
                    {actualites.length === 0 ? (
                        <p className="text-gray-500 text-center">Aucune actualité disponible.</p>
                    ) : (
                        <ul className="space-y-6">
                            {actualites.map((item) => (
                                <li
                                    key={item._id}
                                    className="border rounded-md p-5 shadow-sm hover:shadow-md transition bg-gray-50"
                                >
                                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                                    <p className="text-gray-700 mb-4">{item.description}</p>

                                    <div className="text-sm text-gray-600 space-y-1">
                                        <p>
                                            <span className="font-semibold">📅 Publié du :</span> {formatDate(item.publicationDebut)}
                                        </p>
                                        <p>
                                            <span className="font-semibold">⏳ Jusqu'au :</span> {formatDate(item.publicationFin)}
                                        </p>
                                        <p>
                                            <span className="font-semibold">👥 Inclut les collaborateurs :</span>{' '}
                                            {item.includeCollaborators ? 'Oui' : 'Non'}
                                        </p>

                                        {item.files && item.files.length > 0 && (
                                            <div>
                                                <span className="font-semibold">📎 Fichiers :</span>
                                                <ul className="list-disc pl-5 mt-1">
                                                    {item.files.map((file, index) => (
                                                        <li key={index}>
                                                            <a
                                                                href={file}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="text-blue-500 hover:underline"
                                                            >
                                                                Fichier {index + 1}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        <p>
                                            <span className="font-semibold">🕓 Créé le :</span> {formatDate(item.createdAt)}
                                        </p>
                                        <p>
                                            <span className="font-semibold">🔄 Mis à jour le :</span> {formatDate(item.updatedAt)}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ActualitesList;
