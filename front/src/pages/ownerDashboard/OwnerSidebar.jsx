"use client";
import React from "react";
import { useNavigate } from "react-router-dom";

// MenuItem Component
function MenuItem({ text, icon, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center w-full text-left py-2 px-4 rounded-lg text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-all ${className}`}
    >
      <span className="mr-3 text-black">{icon}</span>
      <span className="text-sm font-medium">{text}</span>
    </button>
  );
}

// Divider Component
function Divider() {
  return (
    <div className="flex shrink-0 mx-4 my-2 h-px bg-gray-300" />
  );
}

// MenuSection Component
function MenuSection({ children, title, className = "" }) {
  return (
    <nav className={`flex flex-col ${className}`}>
      {title && (
        <h2 className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">
          {title}
        </h2>
      )}
      {children}
    </nav>
  );
}

// MenuHeader Component
function MenuHeader() {
  const navigate = useNavigate();

  return (
    <header className="flex items-center px-4 py-3">
      <span className="mr-3 text-black">🏠</span>
      <h1
        className="text-sm font-semibold text-gray-600 cursor-pointer hover:text-blue-600"
        onClick={() => navigate("/owner")}
      >
        Interface
      </h1>
    </header>
  );
}

// Main OwnerSidebar Component
function OwnerSidebar() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col w-64 h-screen bg-white overflow-y-auto">
      <MenuHeader />

      <MenuSection className="mt-2">
        <MenuItem
          text="Consulter les factures"
          icon="📄"
          onClick={() => navigate("/factures")}
        />
        <MenuItem
          text="Consulter les statistiques"
          icon="📊"
          onClick={() => {}}
        />
        <MenuItem
          text="Consulter l'historique"
          icon="⏳"
          onClick={() => navigate("/historique")}
        />
      </MenuSection>

      <Divider />

      <MenuSection className="mt-2">
        <MenuItem
          text="Gérer des actualités"
          icon="📰"
          onClick={() => navigate("/actualite")}
        />
        <MenuItem
          text="Gérer modèle d'arborescence"
          icon="📁"
          onClick={() => navigate("/modeles")}
        />
        <MenuItem
          text="Gérer la corbeille"
          icon="🗑️"
          onClick={() => navigate("/corbeille")}
        />
        <MenuItem
          text="Gérer les informations de la plateforme"
          icon="ℹ️"
          onClick={() => navigate("/PlatformInformations")}
        />
      </MenuSection>

      <Divider />

      <MenuSection title="Gérer compte" className="mt-2">
        <MenuItem
          text="Client"
          icon="👤"
          onClick={() => navigate("/clients")}
        />
        <MenuItem
          text="Collaborateur"
          icon="👥"
          onClick={() => navigate("/collaborateurs")}
        />
        <MenuItem
          text="Guest"
          icon="🎫"
          onClick={() => navigate("/guests")}
        />
     
        <MenuItem
          text="Opérateur maintenance"
          icon="🔧"
           onClick={() => navigate("/gererAdmin")}
        />
      </MenuSection>

      <Divider />

      <MenuSection className="mt-2">
        <MenuItem
          text="Gérer dossier client"
          icon="📁"
          onClick={() => navigate("/gererDossierClient")}
        />
        <MenuItem
          text="Gérer groupes dossiers"
          icon="📂"
          onClick={() => navigate("/groupesDossier")}
        />
        <MenuItem
          text="Affecter collaborateurs au dossiers client"
          icon="🔗"
          onClick={() => navigate("/affectationCollaborateur")}
        />
      </MenuSection>
    </section>
  );
}

export default OwnerSidebar;