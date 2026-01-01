import { useState } from "react";
import "./fieldSetup.css";

function FieldSetup({ onSelectPlant, onOpenUser }) {
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");

  // Store health data for each plant
  const [plantHealth, setPlantHealth] = useState({});

  // Uploaded images
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  // Grid limits
  const rows = Math.min(Number(length) || 0, 20);
  const cols = Math.min(Number(width) || 0, 20);

  // Simulated AI output
  const getRandomHealth = () => {
    const states = ["healthy", "stressed", "diseased"];
    return states[Math.floor(Math.random() * states.length)];
  };

  // Health counts
  const healthCounts = { healthy: 0, stressed: 0, diseased: 0 };

  Object.values(plantHealth).forEach((cell) => {
    if (cell?.health) healthCounts[cell.health]++;
  });

  const totalPlants = Object.keys(plantHealth).length || 1;

  // Health percentages
  const healthPercentages = {
    healthy: Math.round((healthCounts.healthy / totalPlants) * 100),
    stressed: Math.round((healthCounts.stressed / totalPlants) * 100),
    diseased: Math.round((healthCounts.diseased / totalPlants) * 100),
  };

  return (
    <div className="page">
      <div className="field-setup">
        <h1>Field Setup</h1>

        <div className="field-layout">
          {/* LEFT PANEL */}
          <section className="field-form">
            <h2>Field Details</h2>

            <div className="form-group">
              <label>Field Length</label>
              <input
                type="number"
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Field Width</label>
              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
              />
            </div>
            <button className="view-user-btn" onClick={onOpenUser}>
              View Profile
            </button>

            <div className="form-group">
              <label>Upload Crop Images</label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) =>
                  setImages([...images, ...Array.from(e.target.files)])
                }
              />
            </div>

            {/* Image thumbnails */}
            <div className="image-list">
              {images.map((img, index) => (
                <img
                  key={index}
                  src={URL.createObjectURL(img)}
                  className={`thumb ${selectedImage === index ? "active" : ""}`}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>
          </section>

          {/* RIGHT PANEL */}
          <section className="field-preview">
            <h2>Field Preview</h2>

            {/* GRID */}
            <div className="grid-container">
              {rows > 0 && cols > 0 ? (
                Array.from({ length: rows }).map((_, r) => (
                  <div key={r} className="grid-row">
                    {Array.from({ length: cols }).map((_, c) => {
                      const id = `${r}-${c}`;
                      const cell = plantHealth[id];

                      return (
                        <div
                          key={id}
                          className={`grid-cell ${cell?.health || ""}`}
                          onClick={() => {
                            // Only analyze once
                            if (plantHealth[id]) return;

                            const plantData = {
                              health: getRandomHealth(),
                              image:
                                selectedImage !== null
                                  ? images[selectedImage]
                                  : null,
                              position: id,
                            };

                            setPlantHealth((prev) => ({
                              ...prev,
                              [id]: plantData,
                            }));
                          }}
                        />
                      );
                    })}
                  </div>
                ))
              ) : (
                <div className="grid-empty">Enter BOTH length and width</div>
              )}
            </div>

            {/* HEALTH SUMMARY */}
            <div className="health-summary">
              <h3>Health Summary</h3>

              <div className="summary-item">
                <span className="dot healthy"></span>
                Healthy: {healthCounts.healthy}
              </div>

              <div className="summary-item">
                <span className="dot stressed"></span>
                Stressed: {healthCounts.stressed}
              </div>

              <div className="summary-item">
                <span className="dot diseased"></span>
                Diseased: {healthCounts.diseased}
              </div>
            </div>

            {/* VIEW ANALYSIS */}
            <button
              className="view-analysis-btn"
              disabled={Object.keys(plantHealth).length === 0}
              onClick={() => {
                const firstPlant = Object.values(plantHealth)[0];
                if (!firstPlant) return; // ✅ SAFETY FIX

                onSelectPlant({
                  ...firstPlant,
                  percentages: healthPercentages,
                });
              }}
            >
              View Analysis
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}

export default FieldSetup;
