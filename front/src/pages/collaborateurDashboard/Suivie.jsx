import { useState, useRef, useEffect } from "react";
import Header from './Header';
import NavBar from './Navbar';

// SVG icons as components
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
  </svg>
);

const SortIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
    <path d="M5 12a1 1 0 102 0V6.414l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L5 6.414V12z" />
    <path d="M15 8a1 1 0 00-2 0v5.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L15 13.586V8z" />
  </svg>
);

// Sample avatar URLs (in a real app these would come from a database)
const avatarUrls = {
  "Samantha William": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40",
  "Jack Summer": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40",
  "Robert Wise": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40",
};

// Status badge component
const StatusBadge = ({ status }) => {
  const statusStyles = {
    "a traité": "bg-green-100 text-green-800",
    "en cours": "bg-orange-100 text-orange-800",
    "terminé": "bg-gray-100 text-gray-800",
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusStyles[status] || "bg-gray-100 text-gray-800"}`}>
      {status}
    </span>
  );
};

const Suivie = () => {
  // Mock data for clients
  const initialClients = [
    { id: 1, name: "Samantha William", email: "samanthawilliam@gmail.com", group: "groupe1", status: "a traité" },
    { id: 2, name: "Jack Summer", email: "jacksummer@gmail.com", group: "groupe 1", status: "en cours" },
    { id: 3, name: "Samantha William", email: "samanthawilliam@gmail.com", group: "groupe", status: "terminé" },
    { id: 4, name: "Jack Summer", email: "jacksummer@gmail.com", group: "groupe", status: "terminé" },
    { id: 5, name: "Robert Wise", email: "robertwise@gmail.com", group: "groupe", status: "terminé" },
    { id: 6, name: "Samantha William", email: "samanthawilliam@gmail.com", group: "groupe", status: "terminé" },
    { id: 7, name: "Samantha William", email: "samanthawilliam@gmail.com", group: "groupe", status: "terminé" },
  ];

  const groups = ["Groupe 1", "Groupe 2", "Groupe 3", "Groupe 4", "Groupe 5"];

  // State management
  const [clients, setClients] = useState(initialClients);
  const [filteredClients, setFilteredClients] = useState(initialClients);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("Groupe 1");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedClients, setSelectedClients] = useState({});

  const dropdownRef = useRef(null);

  // Handle outside click for dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Filter clients by search term and group
  useEffect(() => {
    let result = clients;

    if (searchTerm) {
      result = result.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedGroup !== "Tous les groupes") {
      result = result.filter(client =>
        client.group.toLowerCase() === selectedGroup.toLowerCase() ||
        (selectedGroup === "Groupe 1" && client.group === "groupe1")
      );
    }

    setFilteredClients(result);
  }, [searchTerm, selectedGroup, clients]);

  // Handle search input change
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle group selection
  const handleGroupSelect = (group) => {
    setSelectedGroup(group);
    setShowDropdown(false);
  };

  // Handle select all checkbox
  const handleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);

    const newSelectedClients = {};
    if (newSelectAll) {
      filteredClients.forEach(client => {
        newSelectedClients[client.id] = true;
      });
    }

    setSelectedClients(newSelectedClients);
  };

  // Handle individual client selection
  const handleSelectClient = (clientId) => {
    setSelectedClients(prev => ({
      ...prev,
      [clientId]: !prev[clientId]
    }));
  };

  return (
    <div>

      <Header />
      <NavBar />

      <div className="max-w-5xl mx-auto p-4 md:p-6 lg:p-8">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">fichiers clients</h1>

        {/* Search and Filter Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Nom du client"
              className="w-full pl-10 pr-4 py-2 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/30"
              value={searchTerm}
              onChange={handleSearch}
            />
            <SearchIcon />
          </div>

          {/* Group Filter */}
          <div className="flex items-center gap-4 w-full md:w-auto">
            <span className="text-sm text-gray-600 whitespace-nowrap">{groups.length} groupes de client</span>

            <div className="relative w-full md:w-auto" ref={dropdownRef}>
              <button
                className="bg-[#F97316] text-white py-2 px-4 rounded-md flex items-center justify-between min-w-[160px] w-full"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <span>{selectedGroup}</span>
                <ChevronDownIcon />
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-full rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
                  <div className="py-1" role="menu" aria-orientation="vertical">
                    {groups.map((group, index) => (
                      <button
                        key={index}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                        onClick={() => handleGroupSelect(group)}
                      >
                        {group}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Client Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 border-b border-gray-200 py-4 px-4 font-medium text-sm text-gray-500">
            <div className="col-span-1 flex items-center justify-center">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-[#F97316] focus:ring-[#F97316]"
                checked={selectAll}
                onChange={handleSelectAll}
              />
            </div>
            <div className="col-span-5 lg:col-span-4 flex items-center">
              <span>Nom</span>
              <SortIcon />
            </div>
            <div className="col-span-3 flex items-center">Groupe</div>
            <div className="col-span-3 lg:col-span-4 flex items-center">
              <span>Status</span>
              <SortIcon />
            </div>
          </div>

          {/* Table Content */}
          {filteredClients.map((client) => (
            <div key={client.id} className="grid grid-cols-12 border-b border-gray-100 py-4 px-4 hover:bg-gray-50 transition-colors">
              <div className="col-span-1 flex justify-center">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-[#F97316] focus:ring-[#F97316]"
                  checked={!!selectedClients[client.id]}
                  onChange={() => handleSelectClient(client.id)}
                />
              </div>
              <div className="col-span-5 lg:col-span-4 flex items-center">
                <img
                  src={avatarUrls[client.name] || "https://via.placeholder.com/40"}
                  alt={`${client.name} avatar`}
                  className="w-8 h-8 rounded-full mr-3"
                />
                <div>
                  <p className="text-sm font-medium text-gray-800">{client.name}</p>
                  <p className="text-xs text-gray-500">{client.email}</p>
                </div>
              </div>
              <div className="col-span-3 flex items-center text-sm text-gray-600">{client.group}</div>
              <div className="col-span-3 lg:col-span-4 flex items-center">
                <StatusBadge status={client.status} />
              </div>
            </div>
          ))}

          {filteredClients.length === 0 && (
            <div className="py-8 text-center text-gray-500">
              Aucun client trouvé
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Suivie;