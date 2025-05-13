import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaFolder, FaChevronRight, FaChevronDown, FaArrowLeft } from "react-icons/fa";
import Header from './Header';
import NavBar from './Navbar';
import { useDropzone } from "react-dropzone";

const BASE_URL = "http://localhost:4000/file";

// Hook d'upload générique
const useUpload = ({ clientId, dossierClientId, folderType }) => {
  const [file, setFile] = useState(null);
  const [files, setFiles] = useState([]);
  const [uploadPercentage, setUploadPercentage] = useState(0);
  const [uploadedFile, setUploadedFile] = useState(null);

  useEffect(() => {
    getAllFiles();
  }, [dossierClientId, folderType]);

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const uploadedFile = acceptedFiles[0];
      uploadedFile["preview"] = URL.createObjectURL(uploadedFile);
      setFile(uploadedFile);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    accept: { "application/pdf": [] },
  });

  const uploadFile = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("clientId", clientId);
    formData.append("dossierClientId", dossierClientId);
    formData.append("folderType", folderType);

    try {
      const { status, data } = await axios.post(BASE_URL + "/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setUploadPercentage(percentCompleted);
        },
      });

      if (status === 201) {
        setUploadedFile(data.file);
        await getAllFiles();
        setFile(null);
        setUploadPercentage(0);
      }
    } catch (error) {
      console.error("Upload error:", error);
    }
  };

  const getAllFiles = async () => {
    const { data } = await axios.get("http://localhost:4000/file/files");
    console.log('Fetched files:', data);
    console.log('Current dossierClientId:', dossierClientId);
    console.log('Current folderType:', folderType);
    setFiles(data.filter(f => 
      (typeof f.dossierClientId === 'object' ? f.dossierClientId._id : f.dossierClientId) === dossierClientId &&
      f.folderType === folderType
    ));
  };

  return {
    isDragActive,
    getRootProps,
    getInputProps,
    file,
    uploadPercentage,
    allFiles: files,
    uploadedFile,
    onUpload: uploadFile,
  };
};

const RecursiveFolder = ({ folder, level = 0, dossierId, clientId }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const upload = useUpload({
    clientId,
    dossierClientId: dossierId,
    folderType: folder.name
  });

  return (
    <div style={{ marginLeft: `${level * 20}px` }}>
      <div className="flex items-center gap-2 py-1">
        {folder.subFolders && folder.subFolders.length > 0 && (
          <button
            onClick={() => setIsExpanded((v) => !v)}
            className="focus:outline-none"
            aria-label={isExpanded ? "Réduire" : "Déplier"}
          >
            {isExpanded ? (
              <FaChevronDown className="text-gray-500" />
            ) : (
              <FaChevronRight className="text-gray-500" />
            )}
          </button>
        )}
        <FaFolder className="text-yellow-500" />
        <span>{folder.name}</span>
        <div {...upload.getRootProps()} className="ml-2 border border-dashed border-blue-400 rounded px-2 py-1 cursor-pointer text-xs bg-blue-50 hover:bg-blue-100">
          <input {...upload.getInputProps()} />
          {upload.isDragActive ? "Déposez le PDF ici..." : "+ Ajouter un PDF (drag & drop ou clic)"}
        </div>
        {upload.file && (
          <button onClick={upload.onUpload} className="ml-2 px-2 py-1 bg-blue-600 text-white rounded text-xs">Uploader</button>
        )}
        {upload.uploadPercentage > 0 && upload.uploadPercentage < 100 && (
          <span className="ml-2 text-xs text-blue-600">{upload.uploadPercentage}%</span>
        )}
      </div>
      {/* Preview of uploaded file */}
      {upload.uploadedFile && (
        <div className="ml-8 mt-1">
          <div className="flex items-center gap-2 bg-green-50 p-2 rounded">
            <a
              href={`http://localhost:4000/${upload.uploadedFile.filePath.replace('back/', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-700 hover:underline text-sm"
            >
              {upload.uploadedFile.fileName}
            </a>
            <span className="text-xs text-green-600">✓ Uploadé</span>
          </div>
        </div>
      )}
      {/* Liste des fichiers PDF */}
      {upload.allFiles.length > 0 && (
        <div className="ml-8 mt-1 p-2 bg-gray-50 rounded border border-blue-100">
          <div className="font-semibold text-xs text-blue-800 mb-1">Fichiers de ce dossier :</div>
          <div className="space-y-1">
            {upload.allFiles.map((file) => (
              <div key={file._id} className="flex items-center gap-2">
                <a
                  href={`http://localhost:4000/${file.filePath.replace('back/', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline text-sm"
                >
                  {file.fileName}
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
      {isExpanded &&
        folder.subFolders &&
        folder.subFolders.map((sub, idx) => (
          <RecursiveFolder key={sub._id || idx} folder={sub} level={level + 1} dossierId={dossierId} clientId={clientId} />
        ))}
    </div>
  );
};

const FolderView1 = () => {
  const { dossierId } = useParams();
  const navigate = useNavigate();
  const [dossier, setDossier] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDossier = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`http://localhost:4000/DossierClient/${dossierId}`);
        if (res.data && res.data.success) {
          setDossier(res.data.dossier);
        }
      } catch (err) {
        setDossier(null);
      } finally {
        setLoading(false);
      }
    };
    fetchDossier();
  }, [dossierId]);

  if (loading) return <div>Chargement...</div>;
  if (!dossier) return <div>Dossier introuvable.</div>;

  return (
    <div>
      <Header />
      <NavBar />
      <div className="max-w-2xl mx-auto p-6">
        <div className="flex justify-start mb-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-3 px-6 py-3 bg-gray-100 text-blue-700 rounded-xl shadow-md hover:bg-blue-50 hover:text-blue-900 transition-colors duration-150 font-semibold text-lg"
          >
            <FaArrowLeft className="text-blue-500 text-2xl" />
            Retour
          </button>
        </div>
        <h1 className="text-2xl font-bold mb-2">{dossier.name}</h1>
        <div className="mb-4 text-gray-600">Structure du dossier :</div>
        {dossier.folders && dossier.folders.length > 0 ? (
          dossier.folders.map((folder, idx) => (
            <RecursiveFolder key={folder._id || idx} folder={folder} dossierId={dossier._id} clientId={dossier.user} />
          ))
        ) : (
          <div className="text-gray-500">Aucune structure de dossier.</div>
        )}
      </div>
    </div>
  );
};

export default FolderView1;
