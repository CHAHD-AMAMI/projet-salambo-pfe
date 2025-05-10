"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


// Client List Header Component
function ClientListHeader() {
  return (
    <header className="mt-1.5 text-base text-blue-700">
      <h1>Liste des clients</h1>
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
      + Créer un compte client
    </button>
  );
}

function ClientTableRow({ client }) {

  const navigate = useNavigate();
  const handleEdit = () => {
    navigate(`/editClient/${client._id}`);  // Corrected: used backticks for string interpolation
    console.log(`Edit client: ${client.name}`);
  };
  const handleDelete = async () => {
    try {
      // Confirm before deleting
      const confirmDelete = window.confirm(`Êtes-vous sûr de vouloir supprimer ${client.name}?`);
      if (!confirmDelete) return;

      // Make DELETE request to the backend to remove the client
      await axios.delete(`http://localhost:4000/users/user/${client._id}`);  // Adjust endpoint if needed
      console.log(`Client ${client.name} deleted successfully`);
      // Trigger the onDelete callback to remove the client from the state in parent component
      onDelete(client._id);
    } catch (error) {
      console.error("Error deleting client:", error);
      alert("La suppression du client a échoué. Veuillez réessayer.");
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
  const [clients, setClients] = useState([]);  // State to store clients data
  const [loading, setLoading] = useState(true); // State for loading indicator
  const [error, setError] = useState(null); // State to handle error message

  useEffect(() => {
    // Fetch clients from the backend
    const fetchClients = async () => {
      try {
        const response = await axios.get("http://localhost:4000/users/clients");  // Adjust the endpoint if needed
        setClients(response.data.clients || []); // Make sure clients is always an array
        setLoading(false); // Set loading to false once data is fetched
      } catch (error) {
        console.error("Error fetching clients:", error);
        setError("An error occurred while fetching the clients.");
        setLoading(false); // Set loading to false even if there's an error
      }
    };

    fetchClients();  // Fetch the clients when the component is mounted
  }, []);  // Empty dependency array means this runs only once after the first render

  if (loading) {
    return <div>Loading...</div>; // Show loading state while data is being fetched
  }

  if (error) {
    return <div>{error}</div>; // Show error if there's an issue with fetching the clients
  }

  if (clients.length === 0) {
    return <div>No clients found.</div>; // Show message if no clients are found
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
          <ClientTableRow key={client._id} client={client} />
        ))}
      </tbody>
    </table>
  );
}
// StatCard component for displaying statistics
const StatCard = ({ value, label, color }) => {
  const colorClasses = {
    blue: "text-blue-600",
    green: "text-emerald-500",
    red: "text-red-500",
    yellow: "text-yellow-500",
  };

  return (
    <div className="flex flex-col gap-2.5 p-5 rounded-xl bg-white shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className={`text-3xl font-bold ${colorClasses[color]}`}>
        {value}
      </div>
      <div className="text-sm text-stone-500">{label}</div>
    </div>
  );
};

const MainContent = () => {
  const [clientsCount, setClientsCount] = useState(0);
  const [collaboratorsCount, setCollaboratorsCount] = useState(0);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch the client count
        const clientsResponse = await axios.get("http://localhost:4000/stats/clients");
        const collaboratorsResponse = await axios.get("http://localhost:4000/stats/collaborators");

        setClientsCount(clientsResponse.data.count);  // Adjust response path if necessary
        setCollaboratorsCount(collaboratorsResponse.data.count);  // Adjust response path if necessary
        setLoading(false);  // Set loading to false once data is fetched
      } catch (error) {
        console.error("Error fetching statistics:", error);
        setError("An error occurred while fetching the statistics.");
        setLoading(false);  // Set loading to false even if there's an error
      }
    };

    fetchStats();  // Call fetch function on component mount
  }, []);  // Empty dependency array means this runs only once after the first render

  if (loading) {
    return <div>Loading...</div>;  // Show loading state while data is being fetched
  }

  if (error) {
    return <div>{error}</div>;  // Show error if there's an issue with fetching the stats
  }

  return (
    <main className="mr-0 flex relative flex-col py-5 pr-5 pb-24 pl-0 mx-0 my-5 rounded-lg bg-white shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
      {/* Client List Section */}
      <section className="flex flex-col px-10 pt-0 pb-10 mt-10 w-full bg-white rounded-3xl max-md:px-5 max-md:pb-24 max-md:mt-10 max-md:max-w-full">
        <div className="flex justify-between items-start">
          <ClientListHeader />
          <CreateClientButton />
        </div>
        <ClientTable />
      </section>

      {/* Statistics Panel Section */}
      <section className="p-8 mt-20 rounded-xl bg-slate-50">
        <h2 className="mb-6 text-xl font-semibold text-zinc-800">Statistiques du plateforme</h2>
        <div className="grid gap-5 grid-cols-[repeat(4,1fr)] max-md:grid-cols-[repeat(2,1fr)] max-sm:grid-cols-[1fr]">
          <StatCard
            value={clientsCount}
            label="Total Clients"
            color="blue"
          />
          <StatCard
            value={collaboratorsCount}
            label="Total Collaborateurs"
            color="green"
          />
          {/* You can add more stats here */}
        </div>
      </section>
    </main>
  );
};

export default MainContent;
