const ProgressBar = ({ percent = 0 }) => {
  const value = Math.min(100, Math.max(0, percent));

  return (
    <div className="progress-ring-wrap" style={{ flexDirection: "column", alignItems: "stretch", gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span className="progress-ring-label">Progress</span>
        <span className="progress-ring-value">{value}%</span>
      </div>
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
};

export default ProgressBar;
