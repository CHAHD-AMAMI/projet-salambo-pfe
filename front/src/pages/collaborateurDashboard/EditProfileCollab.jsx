import React, { useEffect, useState } from "react";
import Header from "./Header";
import NavBar from "./Navbar";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditProfileCollab = ({ onClose, refreshClients }) => {
    const { collaborateurId } = useParams();
    console.log("Collaborateur ID from useParams:", collaborateurId);
    const navigate = useNavigate();
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [user, setUser] = useState({
        name: "",
        lastName: "",
        email: "",
        telephone: "",
        login: "",
        fonction: "",
        password: "",
        avatar: "",
    });

    useEffect(() => {
        if (collaborateurId) {
            fetchUser();
            fetchDecryptedPassword();
        }
    }, [collaborateurId]);

    const fetchUser = async () => {
        try {
            const res = await axios.get(`http://localhost:4000/users/user/${collaborateurId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            });
            console.log("Fetched user data:", res.data.user);
            setUser((prev) => ({ ...prev, ...res.data.user }));
        } catch (err) {
            console.error("Error fetching user data:", err);
        }
    };

    const fetchDecryptedPassword = async () => {
        try {
            const res = await axios.get(`http://localhost:4000/users/user/${collaborateurId}/password`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            });
            setUser((prev) => ({ ...prev, password: res.data.password || "" }));
        } catch (err) {
            console.error("Erreur fetch decrypted password:", err);
            setUser((prev) => ({ ...prev, password: "" }));
        }
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const updateData = { ...user };
            if (!user.password) {
                delete updateData.password;
            }

            console.log("Update Data being sent:", updateData);

            const res = await axios.put(
                `http://localhost:4000/users/user/${collaborateurId}`,
                updateData,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            console.log("Response from update API:", res.data);

            if (res.status === 200) {
                alert("Profil mis à jour !");
                const updatedUser = { ...res.data.user, id: collaborateurId };
                localStorage.setItem("collaborateur", JSON.stringify(updatedUser));
                setUser((prev) => ({ ...prev, ...res.data.user }));
            } else {
                alert(`Erreur de mise à jour ! Status: ${res.status}, Message: ${res.data.message || "No message"}`);
            }

            if (file) {
                const formData = new FormData();
                formData.append("avatar", file);

                console.log("Uploading avatar with FormData:", file.name);

                const avatarRes = await axios.put(
                    `http://localhost:4000/users/user/${collaborateurId}/avatar`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                            "Content-Type": "multipart/form-data",
                        },
                    }
                );

                console.log("Response from avatar update API:", avatarRes.data);

                if (avatarRes.status === 200) {
                    alert("Avatar mis à jour !");
                    setFile(null);
                    setPreview(null);
                    setUser((prev) => ({ ...prev, avatar: avatarRes.data.avatar }));
                } else {
                    alert(`Erreur lors de la mise à jour de l'avatar. Status: ${avatarRes.status}`);
                }
            }

            await fetchUser();
            fetchDecryptedPassword();
        } catch (err) {
            console.error("Update Error:", {
                message: err.message,
                status: err.response?.status,
                data: err.response?.data,
            });
            alert("Une erreur est survenue lors de la mise à jour.");
        }
    };

    return (
        <section className="overflow-hidden bg-zinc-100">
            <Header />
            <NavBar />
            <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
                <div className="flex gap-5 max-md:flex-col">
                    <div className="w-[82%] pr-3 pl-3 pt-0">
                        <section className="flex flex-col px-5 py-6 mt-10 w-full bg-white rounded-3xl shadow-lg">
                            <h2 className="text-xl font-semibold text-blue-700 mb-4">Mon compte</h2>
                            <div className="h-[2px] bg-blue-700 w-20 mb-6" />
                            <div className="flex items-center gap-4 mb-6">
                                <img
                                    src={preview || user.avatar || "/default-avatar.jpg"}
                                    alt="Profile"
                                    className="object-cover rounded-full w-[100px] h-[100px] border-2 border-blue-700 cursor-pointer"
                                    onClick={() => document.getElementById("avatarInput").click()}
                                />
                                <input
                                    id="avatarInput"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                            </div>
                            <form className="flex flex-col w-full" onSubmit={handleUpdate}>
                                <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
                                    <div className="flex flex-col">
                                        <label className="text-gray-700 font-medium mb-1">Prénom</label>
                                        <input
                                            type="text"
                                            value={user.name}
                                            onChange={(e) => setUser({ ...user, name: e.target.value })}
                                            className="px-4 py-3 rounded-lg border border-gray-300 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <label className="text-gray-700 font-medium mb-1">Nom</label>
                                        <input
                                            type="text"
                                            value={user.lastName}
                                            onChange={(e) => setUser({ ...user, lastName: e.target.value })}
                                            className="px-4 py-3 rounded-lg border border-gray-300 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
                                    <div className="flex flex-col">
                                        <label className="text-gray-700 font-medium mb-1">Fonction</label>
                                        <input
                                            type="text"
                                            value={user.fonction}
                                            onChange={(e) => setUser({ ...user, fonction: e.target.value })}
                                            className="px-4 py-3 rounded-lg border border-gray-300 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
                                        <div className="flex flex-col">
                                            <label className="text-gray-700 font-medium mb-1">Email</label>
                                            <input
                                                type="email"
                                                value={user.email}
                                                onChange={(e) => setUser({ ...user, email: e.target.value })}
                                                className="px-4 py-3 rounded-lg border border-gray-300 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                            />
                                        </div>
                                        <div className="flex flex-col">
                                            <label className="text-gray-700 font-medium mb-1">Téléphone</label>
                                            <input
                                                type="tel"
                                                value={user.telephone}
                                                onChange={(e) => setUser({ ...user, telephone: e.target.value })}
                                                className="px-4 py-3 rounded-lg border border-gray-300 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
                                    <div className="flex flex-col">
                                        <label className="text-gray-700 font-medium mb-1">Login</label>
                                        <input
                                            type="text"
                                            value={user.login}
                                            onChange={(e) => setUser({ ...user, login: e.target.value })}
                                            className="px-4 py-3 rounded-lg border border-gray-300 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        />
                                    </div>
                                    <div className="flex flex-col">
                                        <label className="text-gray-700 font-medium mb-1">Mot de passe</label>
                                        <input
                                            type="password"
                                            value={user.password}
                                            onChange={(e) => setUser({ ...user, password: e.target.value })}
                                            placeholder="Entrez un nouveau mot de passe ou laissez tel quel"
                                            className="px-4 py-3 rounded-lg border border-gray-300 text-gray-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        className="bg-blue-700 hover:bg-blue-800 transition-colors text-white font-semibold px-8 py-3 rounded-full shadow-md"
                                    >
                                        Sauvegarder
                                    </button>
                                </div>
                            </form>
                        </section>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EditProfileCollab;