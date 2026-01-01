function MetricCard({ title, value, status, highlight }) {
  return (
    <div className={`metric-card ${highlight ? "highlight" : ""}`}>
      <p className="metric-title">{title}</p>

      <div className="metric-value">
        <h2>{value}</h2>
        {status && <span className="metric-status">{status}</span>}
      </div>
    </div>
  );
}

export default MetricCard;
