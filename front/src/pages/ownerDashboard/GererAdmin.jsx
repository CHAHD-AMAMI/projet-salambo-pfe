"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

// Admin List Header Component
function AdminListHeader() {
  return (
    <header className="mt-1.5 text-base text-blue-700">
      <h1>Liste des administrateurs</h1>
      <div className="flex shrink-0 mt-2 bg-blue-700 rounded-xl h-[3px] w-[114px] max-md:mr-1.5" />
    </header>
  );
}

// Create Admin Button Component
function CreateAdminButton() {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/createAdmin");
    console.log("Create admin button clicked");
  };

  return (
    <button
      onClick={handleClick}
      className="px-5 py-3.5 ml-auto text-lg text-center text-white bg-blue-700 rounded-2xl cursor-pointer duration-[0.2s] transition-[background-color] hover:bg-blue-800"
    >
      + Créer un compte administrateur
    </button>
  );
}

// Admin Table Row Component
function AdminTableRow({ admin, onDelete }) {
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/editAdmin/${admin._id}`);
    console.log(`Edit admin: ${admin.name}`);
  };

  const handleDelete = async () => {
    try {
      const result = await Swal.fire({
        title: "Êtes-vous sûr ?",
        text: `Vous ne pourrez pas annuler cela !\nSupprimer ${admin.name} ?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Oui, supprimer !",
      });

      if (result.isConfirmed) {
        await axios.delete(`http://localhost:3001/users/user/${admin._id}`);
        console.log(`Admin ${admin.name} deleted successfully`);

        Swal.fire({
          title: "Supprimé !",
          text: `${admin.name} a été supprimé.`,
          icon: "success",
        });

        onDelete(admin._id);
      }
    } catch (error) {
      console.error("Error deleting admin:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "La suppression de l'administrateur a échoué. Veuillez réessayer.",
      });
    }
  };

  return (
    <tr className="border-b border-solid border-b-black border-b-opacity-10">
      <td className="p-4">{admin.name}</td>
      <td className="p-4">{admin.lastName}</td>
      <td className="p-4">{admin.email}</td>
      <td className="p-4">{admin.telephone}</td>
      
       
       
    
      <td className="p-4">
        <button
          onClick={handleEdit}
          className="px-4 py-2 bg-blue-700 rounded-md cursor-pointer border-[none] text-[white] hover:bg-blue-800"
        >
          Modifier
        </button>
      </td>
      <td className="p-4">
        <button
          onClick={handleDelete}
          className="px-4 py-2 bg-red-500 rounded-md cursor-pointer border-[none] text-[white] hover:bg-red-600"
        >
          Supprimer
        </button>
      </td>
    </tr>
  );
}

// Admin Table Component
function AdminTable() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const response = await axios.get("http://localhost:3001/users/admins");
        setAdmins(response.data.admins || []);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching admins:", error);
        setError("Une erreur s'est produite lors de la récupération des administrateurs.");
        setLoading(false);
      }
    };

    fetchAdmins();
  }, []);

  const handleDeleteAdmin = (adminId) => {
    setAdmins((prevAdmins) => prevAdmins.filter((admin) => admin._id !== adminId));
  };

  if (loading) {
    return <div>Chargement...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (admins.length === 0) {
    return <div>Aucun administrateur trouvé.</div>;
  }

  return (
    <table className="mt-8 w-full text-left border-collapse">
      <thead>
        <tr className="text-base text-blue-700 border-b-2 border-solid border-b-blue-700 border-b-opacity-20">
          <th className="p-4">Nom</th>
          <th className="p-4">Prénom</th>
          <th className="p-4">Email</th>
          <th className="p-4">Numéro</th>
      
          <th className="p-4"></th>
          <th className="p-4"></th>
        </tr>
      </thead>
      <tbody>
        {admins.map((admin) => (
          <AdminTableRow key={admin._id} admin={admin} onDelete={handleDeleteAdmin} />
        ))}
      </tbody>
    </table>
  );
}

// Main Component
function GererAdmin() {
  return (
    <div className="overflow-hidden bg-zinc-100">
      <OwnerHeader />
      <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col max-md:">
          <div className="w-[18%] max-md:ml-0 max-md:w-full">
            <OwnerSidebar />
          </div>
          <section className="mr-3 flex flex-col px-10 pt-8 pb-10 mt-10 w-full bg-white rounded-3xl max-md:px-5 max-md:pb-24 max-md:mt-10 max-md:max-w-full">
            <div className="flex justify-between items-start">
              <AdminListHeader />
              <CreateAdminButton />
            </div>
            <AdminTable />
          </section>
        </div>
      </div>
    </div>
  );
}

export default GererAdmin;