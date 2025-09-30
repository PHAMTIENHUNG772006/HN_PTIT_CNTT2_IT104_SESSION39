import axios from "axios";
import React, { useState } from "react";

export default function Exercise01() {
  const [file, setFile] = useState<File | null>(null);
  const [image, setImage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Vui lòng chọn file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "demo-clounedinary");
    formData.append("cloud_name", "deyuvrsv9");

    try {
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/deyuvrsv9/image/upload",
        formData
      );
      console.log("Upload thành công:", response.data);

      if (response.status === 200) {
        setImage(response.data.secure_url);
      }
    } catch (error) {
      console.error("Lỗi upload:", error);
    }
  };

  return (
    <div>
      <input type="file" onChange={handleChange} />
      <br />
      <br />
      <button onClick={handleUpload}>Upload File</button>
      <br />
      <br />
      {image && (
        <img
          src={image}
          alt="img"
          style={{ width: "300px", marginBottom: "20px" }}
        />
      )}
    </div>
  );
}
