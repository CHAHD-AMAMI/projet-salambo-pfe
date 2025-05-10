"use client";
import React, { useEffect, useState } from "react";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { Pencil } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditProfile = ({ onClose, refreshClients }) => {
  const { ownerId } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [user, setUser] = useState({
    name: "",
    lastName: "",
    email: "",
    telephone: "",
    login: "",
    password: "",
    avatar: "",
  });

  useEffect(() => {
    if (ownerId) {
      fetchUser();
      fetchDecryptedPassword();
    }
  }, [ownerId]);

  const fetchUser = async () => {
    try {
      if (!ownerId) {
        console.error("Owner ID is null or undefined.");
        return;
      }
      const res = await axios.get(`http://localhost:4000/users/user/${ownerId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      console.log("Fetched user data:", res.data);
      const updatedUser = {
        name: res.data.user.name || "",
        lastName: res.data.user.lastName || "",
        email: res.data.user.email || "",
        telephone: res.data.user.telephone || "",
        login: res.data.user.login || "",
        avatar: res.data.user.avatar || "",
      };
      setUser((prev) => ({ ...prev, ...updatedUser }));

      // Prepend base URL if avatar is a relative path
      const avatarUrl = res.data.user.avatar
        ? res.data.user.avatar.startsWith("http")
          ? res.data.user.avatar
          : `http://localhost:4000${res.data.user.avatar}`
        : "/default-avatar.jpg";
      console.log("Setting preview to:", avatarUrl);
      setPreview(avatarUrl);
    } catch (err) {
      console.error("Erreur fetch user:", err);
      setPreview("/default-avatar.jpg"); // Fallback in case of error
    }
  };

  const fetchDecryptedPassword = async () => {
    try {
      const res = await axios.get(`http://localhost:4000/users/user/${ownerId}/password`, {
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

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      // Prepare user data for update, only include password if changed
      const updateData = { ...user };
      if (!user.password) {
        delete updateData.password; // Don't send empty password
      }

      // 1. Update profile info
      const res = await axios.put(
        `http://localhost:4000/users/user/${ownerId}`,
        updateData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (res.status === 200) {
        alert("Profil mis à jour !");
      } else {
        alert("Erreur de mise à jour !");
      }

      // 2. Upload avatar (if selected)
      if (file) {
        const formData = new FormData();
        formData.append("avatar", file);

        const avatarRes = await axios.put(
          `http://localhost:4000/users/user/avatar`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        if (avatarRes.status === 200) {
          alert("Avatar mis à jour !");
          setFile(null); // Clear file state after successful upload
        } else {
          alert("Erreur lors de la mise à jour de l'avatar.");
        }
      }

      // 3. Refresh user data
      await fetchUser();
      fetchDecryptedPassword();
    } catch (err) {
      console.error("Update error:", err);
      alert("Une erreur est survenue lors de la mise à jour.");
    }
  };

  return (
    <section className="overflow-hidden bg-zinc-100">
      <OwnerHeader />
      <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-[18%]">
            <OwnerSidebar />
          </div>

          <div className="ml-1 w-[82%] pr-3 pl-3 pt-0">
            <section className="flex flex-col px-5 py-6 mt-10 w-full bg-white rounded-3xl shadow-lg">
              <h2 className="text-xl font-semibold text-blue-700 mb-4">Mon compte</h2>
              <div className="h-[2px] bg-blue-700 w-20 mb-6" />

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={preview || "/default-avatar.jpg"}
                  alt="Profile"
                  className="object-cover rounded-full w-[100px] h-[100px] border-2 border-blue-700"
                />
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {user.name} {user.lastName}
                  </h3>
                  <button
                    type="button"
                    onClick={() => document.getElementById("avatarInput").click()}
                    className="text-blue-700 hover:text-blue-900"
                  >
                    <Pencil className="w-5 h-5" />
                  </button>
                  <input
                    id="avatarInput"
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const selectedFile = e.target.files[0];
                      if (selectedFile) {
                        setFile(selectedFile);
                        setPreview(URL.createObjectURL(selectedFile));
                      }
                    }}
                    className="hidden"
                  />
                </div>
              </div>

              <form className="flex flex-col w-full" onSubmit={handleUpdate}>
                <div className="grid grid-cols-2 gap-6 mb-6 max-md:grid-cols-1">
                  <div className="flex flex-col">
                    <label className="text-lg text-gray-600 mb-2 font-medium">Prénom</label>
                    <input
                      type="text"
                      value={user.name}
                      onChange={(e) => setUser({ ...user, name: e.target.value })}
                      className="px-5 py-3 rounded-xl border border-slate-200 text-gray-600"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-lg text-gray-600 mb-2 font-medium">Nom</label>
                    <input
                      type="text"
                      value={user.lastName}
                      onChange={(e) => setUser({ ...user, lastName: e.target.value })}
                      className="px-5 py-3 rounded-xl border border-slate-200 text-gray-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-6 max-md:grid-cols-1">
                  <div className="flex flex-col">
                    <label className="text-lg text-gray-600 mb-2 font-medium">Email</label>
                    <input
                      type="email"
                      value={user.email}
                      onChange={(e) => setUser({ ...user, email: e.target.value })}
                      className="px-5 py-3 rounded-xl border border-slate-200 text-gray-600"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-lg text-gray-600 mb-2 font-medium">Téléphone</label>
                    <input
                      type="tel"
                      value={user.telephone}
                      onChange={(e) => setUser({ ...user, telephone: e.target.value })}
                      className="px-5 py-3 rounded-xl border border-slate-200 text-gray-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-6 max-md:grid-cols-1">
                  <div className="flex flex-col">
                    <label className="text-lg text-gray-600 mb-2 font-medium">Login</label>
                    <input
                      type="text"
                      value={user.login}
                      onChange={(e) => setUser({ ...user, login: e.target.value })}
                      className="px-5 py-3 rounded-xl border border-slate-200 text-gray-600"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-lg text-gray-600 mb-2 font-medium">Mot de passe</label>
                    <input
                      type="password"
                      value={user.password}
                      onChange={(e) => setUser({ ...user, password: e.target.value })}
                      className="px-5 py-3 rounded-xl border border-slate-200 text-gray-600"
                      placeholder="Entrez un nouveau mot de passe ou laissez tel quel"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button type="submit" className="bg-blue-700 text-white px-8 py-3 rounded-full mt-6">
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

export default EditProfile;