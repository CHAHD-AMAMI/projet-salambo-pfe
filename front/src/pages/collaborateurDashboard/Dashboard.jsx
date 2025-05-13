import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Header from './Header';
import NavBar from './Navbar';
import axios from 'axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  let collaborateurId = null;

  if (token) {
    try {
      const payload = token.split('.')[1];
      const decoded = JSON.parse(atob(payload));
      collaborateurId = decoded.userId;
    } catch (e) {
      console.error("Invalid token", e);
    }
  }

  const [dossiers, setDossiers] = useState([]);

  useEffect(() => {
    const fetchDossiers = async () => {
      if (!collaborateurId) return;
      try {
        const res = await axios.get(
          `http://localhost:4000/affectations/collaborateur/${collaborateurId}`
        );
        if (res.data && res.data.success && Array.isArray(res.data.dossiers)) {
          setDossiers(res.data.dossiers);
        } else {
          setDossiers([]);
        }
      } catch (err) {
        setDossiers([]);
      }
    };
    fetchDossiers();
  }, [collaborateurId]);

  // État pour les clients
  const [clients, setClients] = useState([
    {
      id: 1,
      name: 'Samantha William',
      email: 'samanthawiiliam@gmail.com',
      group: 'groupe1',
      status: 'en cours',
    },
    {
      id: 2,
      name: 'Jack Sumner',
      email: 'jacksumner@gmail.com',
      group: 'groupe 1',
      status: 'terminé',
    },
    {
      id: 3,
      name: 'Samantha William',
      email: 'samanthawiiliam@gmail.com',
      group: 'groupe',
      status: 'à traité',
    },
    {
      id: 4,
      name: 'Jack Sumner',
      email: 'jacksumner@gmail.com',
      group: 'groupe',
      status: 'à traité',
    },
    {
      id: 5,
      name: 'Robert Wise',
      email: 'robertwise@gmail.com',
      group: 'groupe',
      status: 'à traité',
    },
    {
      id: 6,
      name: 'Samantha William',
      email: 'samanthawiiliam@gmail.com',
      group: 'groupe',
      status: '$1,750',
    },
    {
      id: 7,
      name: 'Samantha William',
      email: 'samanthawiiliam@gmail.com',
      group: 'groupe',
      status: '$1,750',
    },
  ]);

  // État pour la sélection des clients
  const [selectedClients, setSelectedClients] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  // Données financières
  const financialStats = [
    { label: 'Salary', amount: '$80,156', percentage: 75 },
    { label: 'Marketing Budget', amount: '$60,156', percentage: 60 },
    { label: 'Remboursement', amount: '$90,156', percentage: 90 },
  ];

  // Données du graphique
  const chartData = [
    { period: 'Janv-Avr', real: 80, forecast: 40 },
    { period: 'Mai-Août', real: 60, forecast: 50 },
    { period: 'Sept-Déc', real: 100, forecast: 30 },
  ];

  // Gestion de la sélection des clients
  const handleSelectClient = (clientId) => {
    if (selectedClients.includes(clientId)) {
      setSelectedClients(selectedClients.filter((id) => id !== clientId));
    } else {
      setSelectedClients([...selectedClients, clientId]);
    }
  };

  // Gestion de la sélection de tous les clients
  const handleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);

    if (newSelectAll) {
      setSelectedClients(clients.map((client) => client.id));
    } else {
      setSelectedClients([]);
    }
  };

  // Obtenir la couleur du badge de statut
  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'en cours':
        return 'bg-green-100 text-green-800';
      case 'terminé':
        return 'bg-gray-100 text-gray-800';
      case 'à traité':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div>
      <Header />
      <NavBar />
      <div className="min-h-screen bg-gray-50 flex">
        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main section - Mes dossiers & Mes clients */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Mes dossiers */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">Mes dossiers</h2>
                  <span className="text-sm text-gray-500">{dossiers.length} groupes de client</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-gray-500 text-sm">
                        <th className="py-2">Nom dossier</th>
                        <th className="py-2">Groupe</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dossiers.slice(0, 5).map((folder) => (
                        <tr key={folder._id} className="border-t border-gray-100">
                          <td className="py-3 flex items-center">
                            <span className="inline-flex items-center justify-center bg-yellow-100 p-1.5 rounded mr-2">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-yellow-500"
                              >
                                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                              </svg>
                            </span>
                            <span>{folder.name}</span>
                          </td>
                          <td className="py-3">{folder.groupeDossier?.name || "-"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <button onClick={() => navigate("/dossier")} className="mt-6 w-full bg-blue-500 text-white py-2 rounded-md text-sm hover:bg-blue-600 transition">
                  voir plus
                </button>

              </div>

              {/* Mes clients */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">Derniers dépots de mes clients </h2>
                  <span className="text-sm text-gray-500">5 groupes de client</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-gray-500 text-sm">
                        <th className="px-2 py-2 w-6">
                          <div
                            className="h-4 w-4 border border-gray-300 rounded flex items-center justify-center"
                            onClick={handleSelectAll}
                            style={{ cursor: 'pointer' }}
                          >
                            {selectAll && <div className="h-2 w-2 bg-blue-500 rounded-sm"></div>}
                          </div>
                        </th>
                        <th className="py-2">Nom</th>
                        <th className="py-2">Groupe</th>
                        <th className="py-2">Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clients.slice(0, 7).map((client) => (
                        <tr key={client.id} className="border-t border-gray-100">
                          <td className="px-2 py-3">
                            <div
                              className="h-4 w-4 border border-gray-300 rounded flex items-center justify-center"
                              onClick={() => handleSelectClient(client.id)}
                              style={{ cursor: 'pointer' }}
                            >
                              {selectedClients.includes(client.id) && (
                                <div className="h-2 w-2 bg-blue-500 rounded-sm"></div>
                              )}
                            </div>
                          </td>
                          <td className="py-3">
                            <div className="flex items-center">
                              <img
                                src={`https://i.pravatar.cc/40?u=${client.id}`}
                                alt={`Avatar de ${client.name}`}
                                className="w-8 h-8 rounded-full mr-2 object-cover"
                              />
                              <div>
                                <div className="font-medium">{client.name}</div>
                                <div className="text-xs text-gray-500">{client.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3">{client.group}</td>
                          <td className="py-3">
                            <span
                              className={`text-xs ${getStatusBadgeColor(client.status)} py-1 px-2 rounded-full`}
                            >
                              {client.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <Link
                
                  className="mt-6 block w-full bg-blue-500 text-white py-2 rounded-md text-sm text-center hover:bg-blue-600 transition"
                >
                  voir plus
                </Link>
              </div>
            </div>

            {/* Right side column - Actualité & client profile */}
            <div className="lg:col-span-4 grid grid-cols-1 gap-6">
              {/* Actualité */}
              <div className="bg-blue-500 rounded-lg shadow-md p-5 text-white">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">ACTUALITÉ</h2>
                </div>
                <p className="text-sm">Découvrez notre nouvelle fonctionalité app-build en tant que client.</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <svg
                      width="60"
                      height="60"
                      viewBox="0 0 100 100"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect width="100" height="100" rx="8" fill="#B2E5FF" />
                      <circle cx="65" cy="40" r="18" fill="#FE9D66" />
                      <path
                        d="M30 70C30 58.954 38.954 50 50 50H70C81.046 50 90 58.954 90 70V85C90 88.314 87.314 91 84 91H36C32.686 91 30 88.314 30 85V70Z"
                        fill="#5EB9FF"
                      />
                      <rect x="10" y="30" width="40" height="5" rx="2.5" fill="#5D7B93" />
                      <rect x="10" y="40" width="25" height="5" rx="2.5" fill="#5D7B93" />
                      <rect x="10" y="50" width="35" height="5" rx="2.5" fill="#5D7B93" />
                      <circle cx="65" cy="65" r="10" fill="white" />
                      <rect x="60" y="60" width="10" height="10" rx="2" fill="#5EB9FF" />
                    </svg>
                  </div>
                  <div className="bg-sky-600 py-1 px-6 rounded-md">
                    <button className="w-full text-center" onClick={() => navigate('/actualites')}>
                      VOIR
                    </button>
                  </div>
                </div>
              </div>

              {/* Statistique */}
              <div className="bg-gray-900 text-white rounded-lg shadow-md p-5">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold">statistique</h2>
                  <button className="text-xs text-gray-400 hover:text-white">voir</button>
                </div>

                <div className="space-y-4">
                  {financialStats.map((stat, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{stat.label}</span>
                        <span>{stat.amount}</span>
                      </div>
                      <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-orange-500 rounded-full"
                          style={{ width: `${stat.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart */}
              <div className="bg-white rounded-lg shadow-md p-5">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold">RECETTES LICENCES TRIMESTRIELS</h2>
                </div>

                <div className="h-60 flex items-end justify-between pt-4">
                  {chartData.map((item, index) => (
                    <div key={index} className="flex flex-col items-center space-y-2">
                      <div className="flex space-x-1">
                        <div className="w-8 bg-blue-500" style={{ height: `${item.real}px` }}></div>
                        <div className="w-8 bg-red-400" style={{ height: `${item.forecast}px` }}></div>
                      </div>
                      <div className="text-xs text-gray-500">{item.period}</div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-center mt-4 space-x-8">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500"></div>
                    <span className="text-xs">Réel</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-400"></div>
                    <span className="text-xs">Prévu</span>
                  </div>
                </div>

                <button className="mt-6 w-full bg-gray-500 text-white py-2 rounded-md text-sm hover:bg-gray-600 transition">
                  voir plus
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;