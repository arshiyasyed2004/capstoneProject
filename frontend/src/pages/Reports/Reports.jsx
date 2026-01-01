import { useEffect, useState } from "react";
import "./reports.css";

function Reports({ plant, onBack }) {
  if (!plant) return null;

  const [imageUrl, setImageUrl] = useState(null);

  // ✅ Safe image handling
  useEffect(() => {
    if (plant.image) {
      const url = URL.createObjectURL(plant.image);
      setImageUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [plant.image]);

  const severityMap = {
    healthy: "Low",
    stressed: "Medium",
    diseased: "High",
  };

  const recommendations = {
    healthy: [
      "Continue regular irrigation",
      "Maintain current fertilization schedule",
      "Monitor weekly",
    ],
    stressed: [
      "Increase irrigation slightly",
      "Check soil nutrients",
      "Inspect leaves for discoloration",
    ],
    diseased: [
      "Apply appropriate pesticide/fungicide",
      "Isolate affected plants",
      "Consult agricultural expert",
    ],
  };

  return (
    <div className="analysis-page">
      <button className="back-btn" onClick={onBack}>
        ← Back to Field
      </button>

      {/* ✅ CONTAINER FIX (important) */}
      <div className="analysis-container">
        {/* 🔹 PLANT ANALYSIS CARD */}
        {plant.health && (
          <div className="analysis-card">
            <h2>Crop Health Analysis</h2>

            {imageUrl && (
              <div className="image-box">
                <img src={imageUrl} alt="crop" className="analysis-image" />
              </div>
            )}

            {plant.position && (
              <p>
                <strong>Plant Location:</strong> Row{" "}
                {plant.position.split("-")[0]}, Column{" "}
                {plant.position.split("-")[1]}
              </p>
            )}

            <p className={`status ${plant.health}`}>
              Health Status: <strong>{plant.health}</strong>
            </p>

            <p>
              <strong>Severity:</strong> {severityMap[plant.health]}
            </p>

            <h4>Recommended Actions</h4>
            <ul>
              {recommendations[plant.health].map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <p className="next-check">
              <strong>Next Inspection:</strong> 3–5 days
            </p>
          </div>
        )}

        {/* 🔹 FIELD HEALTH DISTRIBUTION CARD */}
        {plant.percentages && (
          <div className="analysis-card">
            <h2>Field Health Distribution</h2>

            <div className="health-bar">
              <span>Healthy ({plant.percentages.healthy}%)</span>
              <div className="bar">
                <div
                  className="fill healthy"
                  style={{ width: `${plant.percentages.healthy}%` }}
                />
              </div>
            </div>

            <div className="health-bar">
              <span>Stressed ({plant.percentages.stressed}%)</span>
              <div className="bar">
                <div
                  className="fill stressed"
                  style={{ width: `${plant.percentages.stressed}%` }}
                />
              </div>
            </div>

            <div className="health-bar">
              <span>Diseased ({plant.percentages.diseased}%)</span>
              <div className="bar">
                <div
                  className="fill diseased"
                  style={{ width: `${plant.percentages.diseased}%` }}
                />
              </div>
            </div>

            <button
              className="primary-btn"
              onClick={() => alert("PDF download coming soon")}
            >
              Download Report (PDF)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Reports;
