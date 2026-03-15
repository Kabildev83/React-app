import { useState } from "react";
import ImageUploader from "../components/imageupload";
import EmployeeService from "../Services/HomeService/employeeservice";
import { CButton } from "@coreui/react-pro";

const ImageUpload = () => {
  const [images, setImages] = useState([]);
  const [showImages, setShowImages] = useState(false);
  const [uploadImage, setUploadImage] = useState(false);
  const [loading, setLoading] = useState(false);

  const GetImages = async () => {
    setLoading(true);
    try {
      const response = await EmployeeService.getInstance().GetImages();
      if (response.isValidResponse()) {
        setImages(response.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>

      {/* Buttons */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>

        {/* Show Images */}
        <CButton
          color="primary"
          size="sm"
          onClick={async () => {
            setUploadImage(false); // reset uploader
            setShowImages(true);
            await GetImages();
          }}
        >
          Show Images
        </CButton>

        {/* Upload Image */}
        <CButton
          color="secondary"
          size="sm"
          onClick={() => {
            setShowImages(false); // hide gallery
            setUploadImage(true);
          }}
        >
          Upload Image
        </CButton>

      </div>

      {/* Upload Component */}
      {uploadImage && (
        <ImageUploader
          onSubmit={async (formData) => {
            const response = await EmployeeService
              .getInstance()
              .UploadImages(formData);

            if (response.isValidResponse()) {
              setUploadImage(false);
              setShowImages(true);
              await GetImages();
            }
          }}
        />
      )}

      {/* Image Gallery */}
      {showImages && (
        <div className="image-gallery">

          {loading && <p>Loading images...</p>}

          {!loading && images.length === 0 && (
            <p>No images uploaded yet.</p>
          )}

          {!loading &&
            images.map((img) => (
              <img
                key={img.imageId}
                src={`https://localhost:7115/${img.filePath}`}
                alt={img.fileName || "uploaded"}
                width="120"
              />
            ))}
        </div>
      )}

    </div>
  );
};

export default ImageUpload;