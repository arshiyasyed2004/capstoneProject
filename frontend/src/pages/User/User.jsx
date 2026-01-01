import "./user.css";

function User({ onBack }) {
  return (
    <div className="user-page">
      <button className="back-btn" onClick={onBack}>
        ← Back
      </button>

      <div className="user-card">
        <h2>User Profile</h2>

        <p>
          <strong>Name:</strong> Demo Farmer
        </p>
        <p>
          <strong>Role:</strong> Field Manager
        </p>
        <p>
          <strong>Last Scan:</strong> Today
        </p>

        <h3>Activity Summary</h3>
        <p>Total Fields Scanned: 12</p>
        <p>Healthy Fields: 7</p>
        <p>Issues Detected: 5</p>

        <h3>Recent Activity</h3>
        <ul>
          <li>Scanned Field A – Stressed</li>
          <li>Generated Health Report</li>
          <li>Uploaded Crop Image</li>
        </ul>

        <button className="logout-btn">Logout</button>
      </div>
    </div>
  );
}

export default User;
