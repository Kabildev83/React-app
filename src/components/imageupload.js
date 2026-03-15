import React, { useState } from "react";
import { CButton } from "@coreui/react";

const ImageUploader = ({ onSubmit }) => {
  const [files, setFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);

const handleFiles = (selectedFiles) => {

  const allowedExtensions = ["jpg", "jpeg", "png"];

  const fileArray = Array.from(selectedFiles).filter((file) => {

    const extension = file.name.split(".").pop().toLowerCase();

    return (
      file.type.startsWith("image/") ||
      allowedExtensions.includes(extension)
    );

  });

  const previewFiles = fileArray.map((file) => ({
    file,
    preview: URL.createObjectURL(file),
  }));

  setFiles((prev) => [...prev, ...previewFiles]);
};
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleChange = (e) => {
    handleFiles(e.target.files);
  };

  const handleSubmit = async () => {
    const formData = new FormData();

    files.forEach((f) => {
      formData.append("files", f.file);
    });

    await onSubmit(formData);

    setFiles([]);
  };

  return (
    <div className="image-upload-container">

      {/* Drag Drop Area */}
      <div
        className={`drop-zone ${dragActive ? "active" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
      >
        <p>Drag & Drop images here or click to upload</p>

        <input
          type="file"
         accept=".jpg,.jpeg,.png"
          multiple
          onChange={handleChange}
        />
      </div>

      {/* Preview */}
      <div className="preview-grid">
        {files.map((f, index) => (
          <div key={index} className="preview-item">
            <img src={f.preview} alt="preview" />
          </div>
        ))}
      </div>

      {/* Submit Button */}
      {files.length > 0 && (
        <div className="button-container">
          <CButton color="primary" size="sm" onClick={handleSubmit}>
            Submit
          </CButton>
        </div>
      )}

    </div>
  );
};

export default ImageUploader;