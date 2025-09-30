import axios from "axios";
import React, { useState } from "react";

export default function Exercise01() {
  const [files, setFile] = useState<File[]>([]);
  const [images, setImage] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(Array.from(e.target.files));
    }
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      alert("Vui lòng chọn file");
      return;
    }
    for (const file of files) {
        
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
        setImage((prev) => [...prev, response.data.secure_url]);
      }
    } catch (error) {
      console.error("Lỗi upload:", error);
    }
    }
  };

  return (
    <div>
      <input type="file" multiple onChange={handleChange} />
      <br />
      <br />
      <button onClick={handleUpload}>Upload File</button>
      <br />
      <br />
      {images &&
        images.map((image) => (
          <img
            src={image}
            alt="img"
            style={{ width: "300px", marginBottom: "20px" }}
          />
        ))}
    </div>
  );
}
