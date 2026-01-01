import { useState } from "react";
import "./upload.css";

function Upload() {
  const [images, setImages] = useState([]);

  function handleImageUpload(e) {
    const files = Array.from(e.target.files);
    setImages(files);
  }

  return (
    <div className="page">
      <div className="upload-container">
        <h1>Upload Crop Images</h1>

        {/* UPLOAD BOX */}
        <label className="upload-box">
          Click to upload images
          <input
            type="file"
            multiple
            accept="image/*"
            hidden
            onChange={handleImageUpload}
          />
        </label>

        {/* IMAGE PREVIEW */}
        {images.length > 0 && (
          <div className="image-preview-grid">
            {images.map((img, index) => (
              <div key={index} className="image-preview">
                <img
                  src={URL.createObjectURL(img)}
                  alt="preview"
                  onLoad={(e) => URL.revokeObjectURL(e.target.src)}
                />

                <select className="image-tag">
                  <option>Entire Field</option>
                  <option>Row 1</option>
                  <option>Row 2</option>
                  <option>Row 3</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Upload;
