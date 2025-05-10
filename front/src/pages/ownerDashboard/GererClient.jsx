"use client";
import React, { useEffect, useState } from "react";
import axios from "axios"; // Import axios for API requests
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';

// Client List Header Component
function ClientListHeader() {
  return (
    <header className="mt-1.5 text-base text-blue-700">
      <h1>liste des clients</h1>
      <div className="flex shrink-0 mt-2 bg-blue-700 rounded-xl h-[3px] w-[114px] max-md:mr-1.5" />
    </header>
  );
}

// Create Client Button Component
function CreateClientButton() {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/createClient");  // Navigate to the create client page
    console.log("Create client button clicked");
  };

  return (
    <button
      onClick={handleClick}
      className="px-5 py-3.5 ml-auto text-lg text-center text-white bg-blue-700 rounded-2xl cursor-pointer duration-[0.2s] transition-[background-color] hover:bg-blue-800"
    >
      + créer un compte client
    </button>
  );
}

function ClientTableRow({ client, onDelete }) {
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/editClient/${client._id}`); // Navigate to the edit client page
    console.log(`Edit client: ${client.name}`);
  };

  const handleDelete = async () => {
    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: `You won't be able to revert this!\nDelete ${client.name}?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
      });

      if (result.isConfirmed) {
        await axios.delete(`http://localhost:4000/users/user/${client._id}`);
        console.log(`Client ${client.name} deleted successfully`);

        Swal.fire({
          title: "Deleted!",
          text: `${client.name} has been deleted.`,
          icon: "success",
        });

        onDelete(client._id); // Call the onDelete function to update the state
      }
    } catch (error) {
      console.error("Error deleting client:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "La suppression du client a échoué. Veuillez réessayer.",
      });
    }
  };

  return (
    <tr className="border-b border-solid border-b-black border-b-opacity-10">
      <td className="p-4">{client.name}</td>
      <td className="p-4">{client.email}</td>
      <td className="p-4">{client.telephone}</td>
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

// Client Table Component
function ClientTable() {
  const [clients, setClients] = useState([]); // State to store clients data
  const [loading, setLoading] = useState(true); // State for loading indicator
  const [error, setError] = useState(null); // State to handle error message

  useEffect(() => {
    // Fetch clients from the backend
    const fetchClients = async () => {
      try {
        const response = await axios.get("http://localhost:4000/users/clients"); // Adjust the endpoint if needed
        setClients(response.data.clients || []); // Make sure clients is always an array
        
        // Add a specific message when there are no clients
        if (!response.data.clients || response.data.clients.length === 0) {
          setError("Aucun client trouvé dans la base de données. Veuillez ajouter des clients.");
        } else {
          setError(null); // Clear any previous error
        }
        
        setLoading(false); // Set loading to false once data is fetched
      } catch (error) {
        console.error("Error fetching clients:", error);
        setError("Une erreur s'est produite lors de la récupération des clients. Vérifiez la connexion à la base de données.");
        setLoading(false); // Set loading to false even if there's an error
      }
    };

    fetchClients(); // Fetch the clients when the component is mounted
  }, []); // Empty dependency array means this runs only once after the first render

  // Function to handle client deletion
  const handleDeleteClient = (clientId) => {
    setClients((prevClients) => prevClients.filter((client) => client._id !== clientId));
  };

  if (loading) {
    return <div>Loading...</div>; // Show loading state while data is being fetched
  }

  if (error) {
    return <div className="p-4 text-center text-red-600">{error}</div>; // Show formatted error message
  }

  if (clients.length === 0) {
    return <div className="p-4 text-center">Aucun client trouvé. Veuillez créer de nouveaux clients.</div>; // Not needed since we handle this in the error state now
  }

  return (
    <table className="mt-8 w-full text-left border-collapse">
      <thead>
        <tr className="text-base text-blue-700 border-b-2 border-solid border-b-blue-700 border-b-opacity-20">
          <th className="p-4">Nom</th>
          <th className="p-4">Email</th>
          <th className="p-4">Numéro</th>
          <th className="p-4"></th>
          <th className="p-4"></th>
        </tr>
      </thead>
      <tbody>
        {clients.map((client) => (
          <ClientTableRow key={client._id} client={client} onDelete={handleDeleteClient} />
        ))}
      </tbody>
    </table>
  );
}

// Main Component
function GererClient() {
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
              <ClientListHeader />
              <CreateClientButton />
            </div>
            <ClientTable />
          </section>
        </div>
      </div>
    </div>
  );
}

export default GererClient;
