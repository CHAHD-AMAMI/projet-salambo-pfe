"use client";
import React, { useState } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate } from "react-router-dom";
const CreateClient = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    businessName: "",
    legalForm: "",
    adress: "",
    postalCode: "",
    city: "",
    name: "",
    lastName: "",
    email: "",
    telephone: "",
    login: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
   
    console.log("Form Data to be sent:", formData);
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:4000/users/createClient", formData);
      console.log("Client created successfully:", response.data);
      alert("Client crée avec succes!");
      navigate(`/AjoutDossierClient?clientId=${response.data.user._id}`);
    } catch (error) {
        console.error("Error creating client:", error);
        console.error("Backend error response:", error.response?.data); // More detailed error from server
        alert("An error occurred while creating the client. Please try again.");
    }
  };

  return (
    <div className="overflow-hidden bg-zinc-100">
      <OwnerHeader/>
      <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col max-md:">
          <div className="w-[18%] max-md:ml-0 max-md:w-full">
            <OwnerSidebar />
          </div>
        {/* Page Content */}
        <section className="ml-5 w-[90%] max-md:ml-0 max-md:w-full mr-3">
           

            <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-lg shadow-md mt-5">
            <h3 className="text-blue-600 text-lg font-semibold mb-6">
              Création du compte client
            </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="businessName" className="block mb-1 text-sm font-medium text-gray-700">
                    Raison sociale*:
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    placeholder="Raison sociale*"
                    value={formData.businessName}
                    onChange={handleChange}
                    className="input-field border-2 border-gray-300 rounded-md p-2 w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="legalForm" className="block mb-1 text-sm font-medium text-gray-700">
                    Forme juridique*:
                  </label>
                  <input
                    type="text"
                    name="legalForm"
                    placeholder="Forme juridique*"
                    value={formData.legalForm}
                    onChange={handleChange}
                    className="input-field border-2 border-gray-300 rounded-md p-2 w-full"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="adress" className="block mb-1 text-sm font-medium text-gray-700">
                  Adresse*:
                </label>
                <input
                  type="text"
                  name="adress"
                  placeholder="Adresse*"
                  value={formData.adress}
                  onChange={handleChange}
                  className="input-field border-2 border-gray-300 rounded-md p-2 w-full"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="postalCode" className="block mb-1 text-sm font-medium text-gray-700">
                    Code postal*:
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    placeholder="Code postal*"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="input-field border-2 border-gray-300 rounded-md p-2 w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="city" className="block mb-1 text-sm font-medium text-gray-700">
                    Ville*:
                  </label>
                  <input
                    type="text"
                    name="city"
                    placeholder="Ville*"
                    value={formData.city}
                    onChange={handleChange}
                    className="input-field border-2 border-gray-300 rounded-md p-2 w-full"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block mb-1 text-sm font-medium text-gray-700">
                    Nom du dirigeant*:
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Nom du dirigeant*"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field border-2 border-gray-300 rounded-md p-2 w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block mb-1 text-sm font-medium text-gray-700">
                    Prénom du dirigeant*:
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Prénom du dirigeant*"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="input-field border-2 border-gray-300 rounded-md p-2 w-full"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block mb-1 text-sm font-medium text-gray-700">
                    Email*:
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email*"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field border-2 border-gray-300 rounded-md p-2 w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="telephone" className="block mb-1 text-sm font-medium text-gray-700">
                    Téléphone*:
                  </label>
                  <input
                    type="text"
                    name="telephone"
                    placeholder="Téléphone*"
                    value={formData.telephone}
                    onChange={handleChange}
                    className="input-field border-2 border-gray-300 rounded-md p-2 w-full"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="login" className="block mb-1 text-sm font-medium text-gray-700">
                    Login*:
                  </label>
                  <input
                    type="text"
                    name="login"
                    placeholder="Login*"
                    value={formData.login}
                    onChange={handleChange}
                    className="input-field border-2 border-gray-300 rounded-md p-2 w-full"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="password" className="block mb-1 text-sm font-medium text-gray-700">
                    Mot de passe*:
                  </label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Mot de passe*"
                    value={formData.password}
                    onChange={handleChange}
                    className="input-field border-2 border-gray-300 rounded-md p-2 w-full"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-between pt-6">
                <button
                  type="reset"
                  onClick={navigate.bind(null, "/clients")}
                  className="bg-red-500 text-white font-semibold py-2 px-6 rounded hover:bg-red-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white font-semibold py-2 px-6 rounded hover:bg-blue-700"
                >
                  Créer
                </button>
              </div>
            </form>
          
        </section>
        
      </div>
    </div>
    </div>
 
  );
};

export default CreateClient;
