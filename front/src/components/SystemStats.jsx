const SystemStats = ({ stats }) => {
    return (
      <div className="border p-4">
        <h3 className="font-semibold text-lg">Uptime: {stats.uptime} seconds</h3>
        <p>Platform: {stats.platform}</p>
        <p>Total Memory: {stats.totalMemory}</p>
        <p>Free Memory: {stats.freeMemory}</p>
      </div>
    );
  };
  
  export default SystemStats;
  