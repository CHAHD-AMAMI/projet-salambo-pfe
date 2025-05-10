import React, { useEffect, useState } from "react";
import SystemStats from "../components/SystemStats"; // Make sure this component can handle the data properly.
import axios from "axios";

const Maintenance = () => {
  const [systemStats, setSystemStats] = useState(null);

  useEffect(() => {
    const fetchSystemStats = async () => {
      try {
        const response = await axios.get("http://localhost:3001/system1/stats");
        setSystemStats(response.data);
      } catch (error) {
        console.error("Error fetching system stats", error);
      }
    };

    fetchSystemStats();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Tableau de maintenance</h1>

      {/* Section: System Stats */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Statistiques système</h2>
      {systemStats ? (
        <SystemStats stats={systemStats} />
      ) : (
        <p>Loading system stats...</p>
      )}

      {/* More sections can go here later */}
    </div>
  );
};

export default Maintenance;
