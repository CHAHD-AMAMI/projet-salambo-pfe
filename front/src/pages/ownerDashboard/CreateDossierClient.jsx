"use client";
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
import Swal from "sweetalert2"; // Using Sweetalert2 for notifications

// Create an axios instance with default config
const api = axios.create({
    baseURL: 'http://localhost:4000',
    withCredentials: true,
});

// Add a request interceptor to include the token in all requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Internal Button component
function Button({ text, className = "", onClick, disabled = false }) {
    return (
        <button
            className={`${className} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={onClick}
            disabled={disabled}
        >
            {text}{" "}
        </button>
    );
}

// Internal InputField component
function InputField({
    label,
    value,
    onChange,
    name,
    className = "",
    labelClassName = "",
    inputClassName = "",
    required = false,
    placeholder = ""
}) {
    return (
        <div className={className}>
            <label className={`grow my-auto text-base text-neutral-800 ${labelClassName}`}>
                {label}{required && <span className="text-red-500">*</span>}{" "}
            </label>
            <input
                type="text"
                value={value}
                name={name}
                onChange={onChange}
                className={`grow shrink-0 px-3.5 py-4 text-base bg-white rounded-2xl border border-solid basis-0 border-slate-200 text-slate-800 w-fit max-md:pr-5 ${inputClassName}`}
                placeholder={placeholder}
                required={required}
            />
        </div>
    );
}

// Internal DropdownField component
function DropdownField({
    label,
    value,
    options = [],
    onChange,
    name,
    className = "",
    labelClassName = "",
    required = false,
    showEmailForClients = false,
    showDossierCountForGroups = true,
    disabled = false
}) {
    const [isOpen, setIsOpen] = useState(false);
    
    // For displaying selected option
    const selectedOption = options.find(option => option._id === value);
    
    const toggleDropdown = () => {
        if (!disabled) {
            setIsOpen(!isOpen);
        }
    };
    
    const handleSelect = (option) => {
        onChange({
            target: {
                name,
                value: option._id
            }
        });
        setIsOpen(false);
    };
    
    return (
        <div className={`mb-4 ${className}`}>
            <label className={`block text-gray-700 font-medium mb-2 ${labelClassName}`}>
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className="relative">
                <button
                    type="button"
                    onClick={toggleDropdown}
                    className={`w-full px-4 py-2 text-left border rounded-lg ${
                        disabled ? 'bg-gray-100 text-gray-500' : 'bg-white text-gray-700'
                    } focus:outline-none focus:border-blue-500`}
                    disabled={disabled}
                >
                    {selectedOption ? (
                        <span>
                            {selectedOption.name || selectedOption.businessName}
                            {showEmailForClients && selectedOption.email && (
                                <span className="text-gray-500 ml-2">({selectedOption.email})</span>
                            )}
                            {showDossierCountForGroups && name === 'groupeDossierId' && selectedOption.dossierCount !== undefined && (
                                <span className="text-sm text-blue-600 ml-2">
                                    ({selectedOption.dossierCount} dossier{selectedOption.dossierCount !== 1 ? 's' : ''})
                                </span>
                            )}
                        </span>
                    ) : (
                        <span className="text-gray-400">Sélectionner...</span>
                    )}
                </button>
                
                {isOpen && (
                    <div className="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        {options.length === 0 ? (
                            <div className="px-4 py-2 text-gray-500">Aucune option disponible</div>
                        ) : (
                            options.map((option) => (
                                <div
                                    key={option._id}
                                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                                    onClick={() => handleSelect(option)}
                                >
                                    {option.name || option.businessName}
                                    {showEmailForClients && option.email && (
                                        <span className="text-gray-500 ml-2">({option.email})</span>
                                    )}
                                    {showDossierCountForGroups && name === 'groupeDossierId' && option.dossierCount !== undefined && (
                                        <span className="text-sm text-blue-600 ml-2">
                                            ({option.dossierCount} dossier{option.dossierCount !== 1 ? 's' : ''})
                                        </span>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

// Main component
function CreateDossierClient() {
    const navigate = useNavigate();
    const location = useLocation();
    
    // State for form data
    const [formData, setFormData] = useState({
        clientId: "",
        name: "",
        email: "",
        templateId: "",
        groupeDossierId: "",
        stat: "en attente",
        useTemplateMethod: true // Default to using the new template method
    });

    // Data states
    const [templates, setTemplates] = useState([]);
    const [clients, setClients] = useState([]);
    const [groups, setGroups] = useState([]);
    
    // Loading and error states
    const [isLoading, setIsLoading] = useState(false);
    const [isLoadingOptions, setIsLoadingOptions] = useState(true);
    const [error, setError] = useState(null);

    // Get clientId from URL params if available
    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const clientId = queryParams.get('clientId');
        
        if (clientId) {
            // Set the clientId in the form
            setFormData(prev => ({
                ...prev,
                clientId
            }));
            
            // Find the client and set name and email
            const selectedClient = clients.find(client => client._id === clientId);
            if (selectedClient) {
                setFormData(prev => ({
                    ...prev,
                    clientId,
                    name: selectedClient.name || "",
                    email: selectedClient.email || ""
                }));
            } else if (clients.length > 0) {
                // If client not found in the list but we have other clients loaded,
                // it might be because the client was just created
                console.log("Client ID from URL not found in loaded clients list. Fetching client data...");
                
                // Fetch the specific client data
                const fetchClientData = async () => {
                    try {
                        const response = await api.get(`/users/user/${clientId}`);
                        const client = response.data.user || response.data;
                        
                        if (client && client._id) {
                            // Add this client to the clients state
                            const newClient = {
                                _id: client._id,
                                name: client.businessName || `${client.name} ${client.lastName || ''}`,
                                email: client.email
                            };
                            
                            setClients(prev => [newClient, ...prev]);
                            
                            // Update form with this client's data
                            setFormData(prev => ({
                                ...prev,
                                clientId,
                                name: newClient.name || "",
                                email: newClient.email || ""
                            }));
                        }
                    } catch (err) {
                        console.error("Error fetching client data:", err.response?.data || err.message);
                    }
                };
                
                fetchClientData();
            }
        }
    }, [location.search, clients]);

    // Fetch clients, templates, and groups data
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch clients
                const clientsResponse = await api.get("/users/clients");
                const clientsData = clientsResponse.data;
                
                // Handle the actual response format from your API
                const clientsList = clientsData.clients || clientsData;
                if (!Array.isArray(clientsList)) {
                    console.error("Invalid clients data format:", clientsData);
                    throw new Error("Format de données clients invalide");
                }
                
                setClients(clientsList.map(client => ({
                    _id: client._id,
                    name: client.businessName || `${client.name} ${client.lastName || ''}`,
                    email: client.email
                })));

                // Fetch templates
                const templatesResponse = await api.get("/ModeleDossier");
                const templatesData = templatesResponse.data;
                
                // Handle potential response formats (with or without wrapper object)
                const templatesList = templatesData.templates || templatesData;
                if (Array.isArray(templatesList)) {
                    setTemplates(templatesList);
                } else {
                    console.error("Invalid templates format:", templatesData);
                    setTemplates([
                        { _id: "1", name: "Template Standard" },
                        { _id: "2", name: "Template Premium" },
                        { _id: "3", name: "Template Entreprise" },
                        { _id: "4", name: "Template Particulier" }
                    ]);
                }

                // Fetch groupe dossiers
                const groupsResponse = await api.get("/groupeDossiers");
                const groupsData = groupsResponse.data;
                
                // Handle potential response formats
                const groupsList = groupsData.groupes || groupsData;
                if (Array.isArray(groupsList)) {
                    // Sort groups by name for better UX
                    const sortedGroups = [...groupsList].sort((a, b) => 
                        a.name.localeCompare(b.name)
                    );
                    
                    setGroups(sortedGroups);
                    
                    // Enhance groups with their dossier counts for one-to-many perspective
                    const enhancedGroups = [];
                    for (const group of sortedGroups) {
                        try {
                            // Get all dossiers for this group
                            const groupDetailsResponse = await api.get(`/groupeDossiers/${group._id}/stats`);
                            const dossierCount = groupDetailsResponse.data.stats?.nombreDossiers || 0;
                            
                            enhancedGroups.push({
                                ...group,
                                dossierCount
                            });
                        } catch (err) {
                            console.error(`Failed to fetch details for group ${group.name}:`, err);
                            enhancedGroups.push({
                                ...group,
                                dossierCount: 0
                            });
                        }
                    }
                    
                    // Update groups with enhanced information
                    setGroups(enhancedGroups);
                    
                    // If there's at least one group, set it as default
                    if (enhancedGroups.length > 0) {
                        setFormData(prev => ({
                            ...prev,
                            groupeDossierId: enhancedGroups[0]._id
                        }));
                    }
                } else {
                    console.error("Invalid groups format:", groupsData);
                    setGroups([
                        { _id: "default", name: "Groupe par défaut" }
                    ]);
                }

            } catch (err) {
                console.error("Error fetching data:", err);
                const errorMessage = err.response?.data?.message || err.message || "Erreur lors du chargement des données";
                setError(errorMessage);
                // Fallback to static data if API fails
                setClients([
                    { _id: "1", name: "Client A", email: "clientA@example.com" },
                    { _id: "2", name: "Client B", email: "clientB@example.com" },
                    { _id: "3", name: "Client C", email: "clientC@example.com" },
                    { _id: "4", name: "Client D", email: "clientD@example.com" }
                ]);
                
                setTemplates([
                    { _id: "1", name: "Template Standard" },
                    { _id: "2", name: "Template Premium" },
                    { _id: "3", name: "Template Entreprise" },
                    { _id: "4", name: "Template Particulier" }
                ]);
                
                setGroups([
                    { _id: "default", name: "Groupe par défaut" }
                ]);
            } finally {
                setIsLoadingOptions(false);
            }
        };

        fetchData();
    }, []);

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // If client changes, update email and name automatically
        if (name === "clientId") {
            const selectedClient = clients.find(client => client._id === value);
            if (selectedClient) {
                setFormData(prev => ({
                    ...prev,
                    name: selectedClient.name || "",
                    email: selectedClient.email || ""
                }));
            }
        }
    };

    // Form submission handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        // Validate required fields
        if (!formData.clientId || !formData.name || !formData.templateId || !formData.groupeDossierId) {
            setError("Veuillez remplir tous les champs obligatoires");
            setIsLoading(false);
            return;
        }

        try {
            // Find the selected client to get their name
            const selectedClient = clients.find(client => client._id === formData.clientId);
            if (!selectedClient) {
                throw new Error("Client non trouvé");
            }

            // Prepare the data for the API call
            const dossierData = {
                userId: formData.clientId, // Send the client ID
                userName: selectedClient.name,
                name: formData.name,
                modeleDossier: formData.templateId,
                groupeDossier: formData.groupeDossierId,
                email: selectedClient.email,
                useTemplateMethod: formData.useTemplateMethod // Use the template method option
            };

            console.log("Sending dossier data:", dossierData);

            // Make the actual API call to create the dossier
            let response;
            try {
                if (formData.useTemplateMethod) {
                    // Use the dedicated endpoint for template-based creation
                    response = await api.post("/DossierClient/createFromTemplate", {
                        userId: formData.clientId,
                        name: formData.name,
                        templateId: formData.templateId,
                        groupeDossier: formData.groupeDossierId,
                        email: selectedClient.email
                    });
                } else {
                    // Use the standard endpoint with the useTemplateMethod flag
                    response = await api.post("/DossierClient", dossierData);
                }
            } catch (error) {
                if (error.response && error.response.status === 404) {
                    console.log("First endpoint not found, trying alternative...");
                    // Try alternative endpoint format
                    response = await api.post("/DossierClient/create", dossierData);
                } else {
                    throw error;
                }
            }
            
            const data = response.data;

            console.log("Server response:", data);
            
            // Show success notification
            Swal.fire({
                icon: 'success',
                title: 'Succès',
                text: 'Dossier client créé avec succès!'
            });
            
            // Reset form
            setFormData({
                clientId: "",
                name: "",
                email: "",
                templateId: "",
                groupeDossierId: "",
                stat: "en attente",
                useTemplateMethod: true // Reset to default
            });
            
            setIsLoading(false);
            
            // Navigate back to the dossier list
            navigate("/GererDossierClient");
            
        } catch (err) {
            console.error("Error submitting form:", err);
            setError(err.response?.data?.message || err.message || "Une erreur s'est produite");
            Swal.fire({
                icon: 'error',
                title: 'Erreur',
                text: err.response?.data?.message || err.message || "Une erreur s'est produite lors de la création du dossier"
            });
            setIsLoading(false);
        }
    };

    return (
        <div className="overflow-hidden bg-zinc-100">
            <OwnerHeader />
            <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
                <div className="flex gap-5 max-md:flex-col">
                    <div className="w-[18%] max-md:ml-0 max-md:w-full">
                        <OwnerSidebar />
                    </div>
                    <section className="mt-3 mr-3 px-0 py-16 mx-auto my-0 max-w-none bg-white rounded-3xl shadow-[1px_2px_3px_rgba(93,95,239,0.4)] w-[1090px] max-md:px-0 max-md:py-10 max-md:max-w-[991px] max-md:w-[90%] max-sm:max-w-screen-sm">
                        <div className="flex pt-0 mt-0 flex-col items-start px-20 pt-7 pb-14 w-full bg-white rounded-3xl max-md:px-5 max-md:max-w-full">
                            <header className="mt-0 pt-0 ">
                                <h1 className="mt-0 pt-0 ext-base font-medium text-blue-700">
                                    Créer un dossier{" "}
                                </h1>
                                <div className="flex shrink-0 mt-2 bg-blue-700 rounded-xl h-[3px] w-[114px]" />
                            </header>

                            {location.search.includes('clientId') && (
                                <div className="w-full mt-4 p-3 bg-green-100 text-green-700 rounded-lg">
                                    Client créé avec succès! Vous pouvez maintenant assigner un modèle de dossier.
                                </div>
                            )}

                            {error && (
                                <div className="w-full mt-4 p-3 bg-red-100 text-red-700 rounded-lg">
                                    {error}
                                </div>
                            )}

                            {isLoadingOptions ? (
                                <div className="w-full flex justify-center items-center p-10">
                                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-700"></div>
                                    <p className="ml-3 text-blue-700">Chargement des données...</p>
                                </div>
                            ) : (
                                <form className="w-full" onSubmit={handleSubmit}>
                                    {/* Row 0: Select Client */}
                                    <div className="flex gap-5 mt-5 max-md:flex-col">
                                        <DropdownField
                                            label="Client"
                                            value={formData.clientId}
                                            onChange={handleChange}
                                            name="clientId"
                                            options={clients}
                                            className="flex flex-1 gap-3.5 items-center"
                                            labelClassName="shrink-0 w-[150px]"
                                            required={true}
                                            showEmailForClients={true}
                                            disabled={location.search.includes('clientId')}
                                        />
                                    </div>
                                    
                                    {/* Row 1: Nom dossier */}
                                    <div className="flex gap-5 mt-5 max-md:flex-col">
                                        <InputField
                                            label="Nom dossier"
                                            value={formData.name}
                                            onChange={handleChange}
                                            name="name"
                                            className="flex flex-1 gap-3.5 items-center"
                                            labelClassName="shrink-0 w-[150px]"
                                            inputClassName="w-full"
                                            placeholder="Nom du dossier"
                                            required={true}
                                        />
                                    </div>

                                    {/* Row 3: Template dossier */}
                                    <div className="flex gap-5 mt-5 max-md:flex-col">
                                        <DropdownField
                                            label="Modèle de dossier"
                                            value={formData.templateId}
                                            onChange={handleChange}
                                            name="templateId"
                                            options={templates}
                                            className="flex flex-1 gap-3.5 items-center"
                                            labelClassName="shrink-0 w-[150px]"
                                            required={true}
                                        />
                                    </div>

                                    {/* Row 4: Groupe dossier */}
                                    <div className="flex gap-5 mt-5 max-md:flex-col">
                                        <DropdownField
                                            label="Groupe de dossier"
                                            value={formData.groupeDossierId}
                                            onChange={handleChange}
                                            name="groupeDossierId"
                                            options={groups}
                                            className="flex flex-1 gap-3.5 items-center"
                                            labelClassName="shrink-0 w-[150px]"
                                            required={true}
                                            showDossierCountForGroups={true}
                                        />
                                    </div>

                                    {/* Row 5: Use Template Method */}
                                    <div className="flex gap-5 mt-5 max-md:flex-col">
                                        <div className="flex flex-1 gap-3.5 items-center">
                                            <label className="shrink-0 w-[150px]">Utiliser méthode template</label>
                                            <input
                                                type="checkbox"
                                                name="useTemplateMethod"
                                                checked={formData.useTemplateMethod}
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    useTemplateMethod: e.target.checked
                                                })}
                                                className="w-5 h-5"
                                            />
                                            <span className="text-sm text-gray-600 ml-2">
                                                (Statut: {formData.useTemplateMethod ? 'ready' : 'en attente'})
                                            </span>
                                        </div>
                                    </div>

                                    {/* Submit button */}
                                    <div className="mt-8 flex justify-end">
                                        <Button
                                            text="Annuler"
                                            onClick={() => navigate('/GererDossierClient')}
                                            className="px-7 py-3 mr-5 text-base font-bold text-center text-red-500 hover:text-white border border-red-500 hover:bg-red-500 rounded-2xl transition-colors max-md:px-5"
                                        />
                                        <Button
                                            text={isLoading ? "Création en cours..." : "Créer le dossier"}
                                            disabled={isLoading}
                                            className="px-7 py-3 text-base font-bold text-center text-white bg-indigo-600 rounded-2xl hover:bg-indigo-700 transition-colors max-md:px-5"
                                            onClick={() => {}}
                                            type="submit"
                                        />
                                    </div>
                                </form>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default CreateDossierClient;