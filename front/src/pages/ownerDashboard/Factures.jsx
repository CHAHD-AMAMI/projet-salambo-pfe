import { useEffect, useState } from "react";
import axios from "axios";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";

function ActionButton({ text, color, onClick }) {
    const getButtonColor = () => {
        switch (color) {
            case "green": return "bg-green-500 hover:bg-green-600";
            case "blue": return "bg-sky-500 hover:bg-sky-600";
            case "red": return "bg-red-600 hover:bg-red-700";
            default: return "bg-gray-500 hover:bg-gray-600";
        }
    };

    return (
        <button
            className={`px-5 py-2.5 text-lg text-white ${getButtonColor()} rounded-2xl cursor-pointer border-[none]`}
            onClick={onClick}
            type="button"
        >
            {text}
        </button>
    );
}

function InvoiceTableRow({ id, clientName, invoiceName, depositDate, onView, onDownload, onDelete }) {
    return (
        <div className="flex items-center mb-3 rounded-xl shadow-sm bg-white hover:shadow-md transition-shadow duration-300 px-4 py-3 max-md:flex-col max-md:items-start">
            <div className="flex-1 text-base font-medium text-gray-800">{clientName}</div>
            <div className="flex-1 text-base font-medium text-gray-800">{invoiceName}</div>
            <div className="flex-1 text-base font-medium text-gray-800">{depositDate}</div>
            <div className="flex-1 flex justify-center">
                <ActionButton text="Voir" color="green" onClick={() => onView(id, invoiceName)} />
            </div>
            <div className="flex-1 flex justify-center">
                <ActionButton text="Télécharger" color="blue" onClick={() => onDownload(id, invoiceName)} />
            </div>
            <div className="flex-1 flex justify-center">
                <ActionButton text="Supprimer" color="red" onClick={() => onDelete(id)} />
            </div>
        </div>
    );
}

function InvoiceTableHeader() {
    const headers = ["Nom client", "Nom facture", "Date dépôt", "Voir", "Télécharger", "Supprimer"];

    return (
        <div className="flex justify-between items-center bg-blue-100 rounded-xl p-4 shadow-sm max-md:flex-col max-md:items-start">
            {headers.map((header, index) => (
                <h3 key={index} className="flex-1 text-base font-semibold text-blue-900 text-center">
                    {header}
                </h3>
            ))}
        </div>
    );
}

function Factures() {
    const [invoices, setInvoices] = useState([]);

    useEffect(() => {
        const fetchFactures = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await axios.get("http://localhost:4000/factures/", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.data.success) {
                    setInvoices(response.data.factures);
                } else {
                    alert("Erreur lors de la récupération des factures : " + response.data.message);
                }
            } catch (err) {
                console.error("Failed to fetch invoices", err);
                alert("Erreur lors de la récupération des factures : " + err.message);
            }
        };

        fetchFactures();
    }, []);

    const handleView = async (id, invoiceName) => {
        const token = localStorage.getItem("token");

        try {
            const res = await axios.get(`http://localhost:4000/factures/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (res.data.success) {
                const url = res.data.filePath; // Use the full URL directly
                window.open(url, "_blank"); // Open the file in a new tab
            } else {
                alert("Erreur lors de la visualisation de la facture : " + res.data.message);
            }
        } catch (error) {
            console.error("Erreur lors de la visualisation de la facture:", error);
            alert("Impossible de visualiser la facture : " + (error.response?.data?.message || "Le fichier n'est pas accessible sur le serveur. Vérifiez que le fichier existe."));
        }
    };

    const handleDownload = async (id, invoiceName) => {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get(`http://localhost:4000/factures/${id}/download`, {
                responseType: "blob",
                headers: { Authorization: `Bearer ${token}` }
            });

            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", invoiceName); // Use the original invoice name
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Erreur lors du téléchargement de la facture:", error);
            alert("Impossible de télécharger la facture : " + (error.response?.data?.message || error.message));
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Êtes-vous sûr de vouloir supprimer cette facture ?")) return;
        const token = localStorage.getItem("token");
        try {
            const res = await axios.delete(`http://localhost:4000/factures/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data.success) {
                setInvoices(prev => prev.filter(f => f._id !== id));
                alert("Facture supprimée avec succès");
            } else {
                alert("Erreur lors de la suppression de la facture : " + res.data.message);
            }
        } catch (err) {
            console.error("Error deleting invoice", err);
            alert("Erreur lors de la suppression de la facture : " + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div className="overflow-hidden  bg-zinc-100">
            <OwnerHeader />
            <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
                <div className="flex gap-5 max-md:flex-col max-md:">
                    <div className="w-[18%] max-md:ml-0 max-md:w-full">
                        <OwnerSidebar />
                    </div>
                    <section className="mt-3 mr-3 flex-1 bg-white rounded-3xl p-6 shadow-md">
                        <header className="mb-6 text-2xl font-bold text-blue-900 tracking-wide border-b pb-2">
                            🧾 Factures
                        </header>

                        <div className="w-full space-y-4">
                            <InvoiceTableHeader />
                            {invoices.length === 0 ? (
                                <p className="text-center text-gray-500">Aucune facture trouvée</p>
                            ) : (
                                invoices.map(invoice => (
                                    <InvoiceTableRow
                                        key={invoice._id}
                                        id={invoice._id}
                                        clientName={invoice.userId?.name || "Client"}
                                        invoiceName={invoice.originalName}
                                        depositDate={new Date(invoice.createdAt).toLocaleDateString()}
                                        onView={handleView}
                                        onDownload={handleDownload}
                                        onDelete={handleDelete}
                                    />
                                ))
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default Factures;