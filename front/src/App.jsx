import SeConnecter from './pages/login/SeConnecter';
import HomePage from './pages/homePage/HomePage';
import OwnerDashboard from './pages/ownerDashboard/OwnerDashboard';
import { Routes, Route } from 'react-router-dom';
import GererClient from './pages/ownerDashboard/GererClient';
import CreateClient from './pages/ownerDashboard/CreateClient';
import Project from './pages/Project';
import EditClient from './pages/ownerDashboard/EditClient';
import EditProfile from './pages/ownerDashboard/EditProfile';
import CreateActualite from './pages/ownerDashboard/CreateActualite';
import ProtectedRoute from './components/ProtectedRoute'; // Import ProtectedRoute
import PlatformInformations from './pages/ownerDashboard/PlatformInformations';
import GererGuest from './pages/ownerDashboard/GererGuest';
import CreateGuest from './pages/ownerDashboard/CreateGuest';
import UpdateGuest from './pages/ownerDashboard/UpdateGuest';
import GererCollaborateur from './pages/ownerDashboard/GererCollaborateurs';
import CreateCollaborateur from './pages/ownerDashboard/CreateCollaborateur';
import EditCollaborateur from './pages/ownerDashboard/EditCollaborateur';
import GererModeles from './pages/ownerDashboard/GererModeles';
import FolderView from './pages/ownerDashboard/FolderView';
import ModeleView from './pages/ownerDashboard/ModeleView';
import CreateModele from './pages/ownerDashboard/CreateModele';
import GererActualite from './pages/ownerDashboard/GererActualite';
import Factures from './pages/ownerDashboard/Factures';
import EditActualite from './pages/ownerDashboard/EditActualite';
import GererGroupeDossier from './pages/ownerDashboard/GererGroupeDossier';
import AjoutGroupeDossier from './pages/ownerDashboard/AjoutGroupeDossier';
import ModifierGroupeDossier from './pages/ownerDashboard/ModifierGroupeDossier';
import AffectationCollaborateur from './pages/ownerDashboard/AffectationCollaborateur';
import OwnerTrash from './pages/ownerDashboard/OwnerTrash';
import GererDossierClient from './pages/ownerDashboard/GererDossierClient';
import CreateDossierClient from './pages/ownerDashboard/CreateDossierClient';
import GererAdmin from './pages/ownerDashboard/GererAdmin';
import CreateAdmin from './pages/ownerDashboard/CreateAdmin';
import Historique from './pages/ownerDashboard/Historique';
import ModifierDossier from './pages/ownerDashboard/ModifierDossier';
const App = () => {
  return (
    <div>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/seconnecter" element={<SeConnecter />} />
        <Route path="/project" element={<Project />} />
        <Route path="/platformInformations" element={<PlatformInformations />} />
       
        {/* Protected Routes */}
        <Route
          path="/owner"
          element={
            <ProtectedRoute>
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/clients"
          element={
            <ProtectedRoute>
              <GererClient />
            </ProtectedRoute>
          }
        />
        <Route
          path="/createClient"
          element={
            <ProtectedRoute>
              <CreateClient />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editClient/:clientId"
          element={
            <ProtectedRoute>
              <EditClient />
            </ProtectedRoute>
          }
        />
        <Route
          path="/editProfile/:ownerId"
          element={
            <ProtectedRoute>
              <EditProfile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/createActualite"
          element={
            <ProtectedRoute>
              <CreateActualite />
            </ProtectedRoute>
          }
        />

        <Route
          path="/platformInformations"
          element={
            <ProtectedRoute>
              <PlatformInformations />
            </ProtectedRoute>
          }
        />
               <Route
          path="/createGuest"
          element={
            <ProtectedRoute>
              <CreateGuest />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/updateGuest/:userId"
          element={
            <ProtectedRoute>
              <UpdateGuest />
            </ProtectedRoute>
          }
        />
                <Route
          path="/guests"
          element={
            <ProtectedRoute>
              <GererGuest />
            </ProtectedRoute>
          }
        />
                        <Route
          path="/collaborateurs"
          element={
            <ProtectedRoute>
              <GererCollaborateur />
            </ProtectedRoute>
          }
        />
                       <Route
          path="/createCollaborateur"
          element={
            <ProtectedRoute>
              <CreateCollaborateur />
            </ProtectedRoute>
          }
        />
                <Route
          path="/editCollaborateur/:userId"
          element={
            <ProtectedRoute>
              <EditCollaborateur />
            </ProtectedRoute>
          }
        />
                <Route
          path="/modeles"
          element={
            <ProtectedRoute>
              <GererModeles />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modeleView/:id"
          element={
            <ProtectedRoute>
              <ModeleView />
            </ProtectedRoute>
          }
        />
        <Route
          path="/folderView/:dossierId"
          element={
            <ProtectedRoute>
              <FolderView />
            </ProtectedRoute>
          }
        />
          <Route
          path="/folder/:id/:folderId"
          element={
            <ProtectedRoute>
              <FolderView />
            </ProtectedRoute>
          }
        />
                <Route
          path="/createModele"
          element={
            <ProtectedRoute>
              <CreateModele />
            </ProtectedRoute>
          }
        />
               <Route
          path="/actualite"
          element={
            <ProtectedRoute>
              <GererActualite />
            </ProtectedRoute>
          }
        />
            <Route
          path="/factures"
          element={
            <ProtectedRoute>
              <Factures />
            </ProtectedRoute>
          }
        />
                    <Route
          path="/EditActualite/:id"
          element={
            <ProtectedRoute>
              <EditActualite />
            </ProtectedRoute>
          }
        />
              <Route
          path="/groupesDossier"
          element={
            <ProtectedRoute>
              <GererGroupeDossier />
            </ProtectedRoute>
          }
        />
                      <Route
          path="/AjoutGroupeDossier"
          element={
            <ProtectedRoute>
              <AjoutGroupeDossier />
            </ProtectedRoute>
          }
        />
             
        <Route
          path="/modifierGroupeDossier/:groupeId"
          element={
            <ProtectedRoute>
              <ModifierGroupeDossier />
            </ProtectedRoute>
          }
        />  
          <Route
          path="/affectationCollaborateur"
          element={
            <ProtectedRoute>
              <AffectationCollaborateur />
            </ProtectedRoute>
          }
        />     
                  <Route
          path="/corbeille"
          element={
            <ProtectedRoute>
              <OwnerTrash />
            </ProtectedRoute>
          }
        />     
                          <Route
          path="/GererDossierClient"
          element={
            <ProtectedRoute>
              <GererDossierClient />
            </ProtectedRoute>
          }
        /> 
                <Route
          path="/AjoutDossierClient"
          element={
            <ProtectedRoute>
              <CreateDossierClient />
            </ProtectedRoute>
          }
        />
                <Route
          path="/modifierDossier/:dossierId"
          element={
            <ProtectedRoute>
              <ModifierDossier />
            </ProtectedRoute>
          }
        />
                        <Route
          path="/gererAdmin"
          element={
            <ProtectedRoute>
              <GererAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/createAdmin"
          element={
            <ProtectedRoute>
              <CreateAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/historique"
          element={
            <ProtectedRoute>
              <Historique />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
