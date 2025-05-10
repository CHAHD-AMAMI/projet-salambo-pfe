import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditClient = ({ onClose, refreshClients }) => {
  const { clientId } = useParams();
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
    password: "", // password shouldn't be part of the fetched data, set to empty
  });
  
  useEffect(() => {
    const fetchClientData = async () => {
      try {
        const response = await axios.get(`http://localhost:4000/users/user/${clientId}`);
        console.log("Fetched client data:", response.data);

        // Access the user object inside response.data
        const user = response.data.user;

        // Ensure that all fields are set correctly
        setFormData({
          businessName: user.businessName || "",
          legalForm: user.legalForm || "",
          adress: user.adress || "",
          postalCode: user.postalCode || "",
          city: user.city || "",
          name: user.name || "",
          lastName: user.lastName || "",
          email: user.email || "",
          telephone: user.telephone || "",
          login: user.login || "",
          password: user.password || "", // Resetting password as it's not part of the response
        });
      } catch (error) {
        console.error("Error fetching client data:", error);
        alert("An error occurred while fetching client data.");
      }
    };

    fetchClientData();
  }, [clientId]);

  // Debugging to ensure formData is updated correctly
  useEffect(() => {
    console.log("FormData updated:", formData);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      console.log("Token being sent:", token); // Debug the token

      await axios.put(
        `http://localhost:4000/users/user/${clientId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Client updated successfully!");

      if (refreshClients) {
        refreshClients(); // Call the refresh function if it exists
      }

      if (onClose) {
        onClose(); // Call the close function if it exists
      }

      navigate("/clients");
    } catch (error) {
      console.error("Error updating client:", error);
      alert("An error occurred while updating the client.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-lg w-[700px] max-w-full">
        <h3 className="text-blue-600 text-lg font-semibold mb-6">
          Modifier le compte client
        </h3>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="businessName"
              placeholder="Raison sociale*"
              value={formData.businessName}
              onChange={handleChange}
              className="input-field border-2 border-gray-300 rounded-md p-2"
              required
            />
            <input
              type="text"
              name="legalForm"
              placeholder="Forme juridique*"
              value={formData.legalForm}
              onChange={handleChange}
              className="input-field border-2 border-gray-300 rounded-md p-2"
              required
            />
          </div>

          <input
            type="text"
            name="adress"
            placeholder="Adresse*"
            value={formData.adress}
            onChange={handleChange}
            className="input-field w-full border-2 border-gray-300 rounded-md p-2"
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="postalCode"
              placeholder="Code postal*"
              value={formData.postalCode}
              onChange={handleChange}
              className="input-field border-2 border-gray-300 rounded-md p-2"
              required
            />
            <input
              type="text"
              name="city"
              placeholder="Ville*"
              value={formData.city}
              onChange={handleChange}
              className="input-field border-2 border-gray-300 rounded-md p-2"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Nom du dirigeant*"
              value={formData.name}
              onChange={handleChange}
              className="input-field border-2 border-gray-300 rounded-md p-2"
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Prénom du dirigeant*"
              value={formData.lastName}
              onChange={handleChange}
              className="input-field border-2 border-gray-300 rounded-md p-2"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="email"
              name="email"
              placeholder="Email*"
              value={formData.email}
              onChange={handleChange}
              className="input-field border-2 border-gray-300 rounded-md p-2"
              required
            />
            <input
              type="text"
              name="telephone"
              placeholder="Téléphone*"
              value={formData.telephone}
              onChange={handleChange}
              className="input-field border-2 border-gray-300 rounded-md p-2"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="login"
              placeholder="Login*"
              value={formData.login}
              onChange={handleChange}
              className="input-field border-2 border-gray-300 rounded-md p-2"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Mot de passe*"
              value={formData.password}
              onChange={handleChange}
              className="input-field border-2 border-gray-300 rounded-md p-2"

            />
          </div>

          <div className="flex justify-between pt-6">
            <button
              type="reset"
              className="bg-red-500 text-white font-semibold py-2 px-6 rounded hover:bg-red-600"
              onClick={navigate.bind(null, "/clients")}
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

export default EditClient;
