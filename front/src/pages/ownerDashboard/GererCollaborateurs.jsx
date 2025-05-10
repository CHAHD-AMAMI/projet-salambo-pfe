"use client";
import React, { useState, useEffect } from "react";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";

// Fetch function for collaborateurs
const fetchCollaborateurs = async () => {
  try {
    const response = await fetch("http://localhost:3001/users/collaborateurs"); // Update this API endpoint
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to fetch collaborateurs");
    return data.collaborateurs;
  } catch (error) {
    console.error("Error fetching collaborateurs:", error);
    return [];
  }
};

// Button to create new collaborateur
function CreateCollaborateurButton() {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/createCollaborateur");  // Navigate to the create collaborateur page
  };

  return (
    <button
      onClick={handleClick}
      className="px-5 py-3.5 ml-auto text-lg text-center text-white bg-blue-700 rounded-2xl cursor-pointer duration-[0.2s] transition-[background-color] hover:bg-blue-800"
    >
      + créer un collaborateur
    </button>
  );
}

// Button Component
function Button({
  children,
  variant = "primary",
  size = "medium",
  onClick,
  className = "",
  ...props
}) {
  const baseClasses = "transition-all cursor-pointer duration-[0.2s] ease-[ease] rounded-md text-white";
  const variantClasses = {
    primary: "bg-blue-700",
    danger: "bg-red-600",
  };
  const sizeClasses = {
    small: "px-4 py-2 text-sm max-md:px-4 max-md:py-1.5 max-md:text-base max-sm:px-2.5 max-sm:py-1.5 max-sm:text-sm",
    medium: "px-5 py-2.5 text-sm max-md:px-4 max-md:py-2 max-md:text-sm max-sm:px-3 max-sm:py-1.5 max-sm:text-xs",
    large: "px-6 py-3 text-base max-md:px-5 max-md:py-2.5 max-md:text-base max-sm:px-4 max-sm:py-2 max-sm:text-sm",
  };
  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <button className={buttonClasses} onClick={onClick} {...props}>
      {children}
    </button>
  );
}

// Collaborateur List Header
function CollaborateurListHeader() {
  return (
    <header className="mb-5">
      <div
        dangerouslySetInnerHTML={{
          __html:
            `<svg id="370:250" width="1050" height="30" viewBox="0 0 1050 30" fill="none" xmlns="http://www.w3.org/2000/svg" class="collaborateur-list-svg" style="width: 1050px; height: 30px; margin-bottom: 20px"> 
              <text fill="#1814F3" xml:space="preserve" style="white-space: pre" font-family="Inter" font-size="20" font-weight="500" letter-spacing="0em">
                <tspan x="16" y="15.3182">liste des collaborateurs</tspan>
              </text> 
              <rect y="29" width="1050" height="1" fill="#F4F5F7"></rect> 
              <path d="M15.5 30C15.5 28.3431 16.8431 27 18.5 27H126.5C128.157 27 129.5 28.3431 129.5 30H15.5Z" fill="#1814F3"></path> 
            </svg>`,

        }}
      />
    </header>
  );
}

// Collaborateur List Row
function CollaborateurListRow({ name, email, telephone, onDelete, collaborateurId }) {
  const navigate = useNavigate();

  const handleModify = () => {
    navigate(`/editCollaborateur/${collaborateurId}`); // Navigate to the UpdateCollaborateur page with the collaborateurId
  };

  const handleDelete = async () => {
    try {
      const result = await Swal.fire({
        title: "Êtes-vous sûr ?",
        text: `Vous ne pourrez pas annuler cette action !\nSupprimer ${name} ?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Oui, supprimer !",
        cancelButtonText: "Annuler",
      });

      if (result.isConfirmed) {
        await axios.delete(`http://localhost:3001/users/user/${collaborateurId}`);
        console.log(`Collaborateur ${name} deleted successfully`);

        Swal.fire({
          title: "Supprimé !",
          text: `${name} supprimé avec succès.`,
          icon: "success",
        });

        onDelete(collaborateurId); // Call the onDelete function to update the state
      }
    } catch (error) {
      console.error("Error deleting collaborateur:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "La suppression du collaborateur a échoué. Veuillez réessayer.",
      });
    }
  };

  return (
    <article className="grid gap-5 items-center px-5 py-4 border-b border-solid transition-all border-b-gray-100 duration-[0.2s] ease-[ease] grid-cols-[1fr_1.2fr_0.8fr_1fr_auto] max-md:gap-4 max-md:px-4 max-md:py-3 max-sm:gap-2.5 max-sm:p-2.5 max-sm:grid-cols-[1fr]">
      <div className="px-2.5 py-0 text-base text-left text-[black]">{name}</div>
      <div className="px-2.5 py-0 text-base text-left text-[black]">{email}</div>
      <div className="px-2.5 py-0 text-base text-left text-[black]">{telephone}</div>
      <div className="flex gap-2.5 items-center ml-auto">
        <Button variant="primary" onClick={handleModify} size="small">
          Modifier
        </Button>
        <Button variant="danger" onClick={handleDelete} size="small">
          Supprimer
        </Button>
      </div>
    </article>
  );
}

// Collaborateur List Table
function CollaborateurListTable({ collaborateurs, setCollaborateurs }) {
  const handleDeleteCollaborateur = (collaborateurId) => {
    setCollaborateurs((prevCollaborateurs) => prevCollaborateurs.filter((collaborateur) => collaborateur._id !== collaborateurId));
  };

  return (
    <div className="w-full">
      <div className="overflow-hidden w-full rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
        <div className="grid gap-5 px-5 py-4 bg-gray-50 border-b-2 border-solid border-b-gray-200 grid-cols-[1fr_1.2fr_0.8fr_1fr_auto]">
          <div className="text-sm font-semibold text-blue-700">Nom</div>
          <div className="text-sm font-semibold text-blue-700">Email</div>
          <div className="text-sm font-semibold text-blue-700">Téléphone</div>
          <div className="w-[180px]" />
        </div>
        {collaborateurs.length > 0 ? (
          collaborateurs.map((collaborateur) => (
            <CollaborateurListRow
              key={collaborateur._id}
              collaborateurId={collaborateur._id} // Pass the collaborateurId to the CollaborateurListRow
              name={collaborateur.name}
              email={collaborateur.email}
              telephone={collaborateur.telephone}
              onDelete={handleDeleteCollaborateur} // Pass the delete handler
            />
          ))
        ) : (
          <div className="p-4 text-center text-gray-500">Aucun collaborateur trouvé</div>
        )}
      </div>
    </div>
  );
}

// Main Component for Collaborateurs
function GererCollaborateur() {
  const [collaborateurs, setCollaborateurs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCollaborateurs = async () => {
      const data = await fetchCollaborateurs();
      setCollaborateurs(data);
      setLoading(false);
    };
    loadCollaborateurs();
  }, []);

  return (
    <div className="overflow-hidden bg-zinc-100">
      <OwnerHeader />
      <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col">
          <div className="w-[18%] max-md:ml-0 max-md:w-full">
            <OwnerSidebar />
          </div>
          <section className="p-8 bg-white rounded-3xl mt-5 mr-3 w-full">
            <CollaborateurListHeader />
            <div className="flex justify-end mb-5">
              <CreateCollaborateurButton />
            </div>
            {loading ? (
              <div className="p-4 text-center text-gray-500">Chargement...</div>
            ) : (
              <CollaborateurListTable collaborateurs={collaborateurs} setCollaborateurs={setCollaborateurs} />
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default GererCollaborateur;
