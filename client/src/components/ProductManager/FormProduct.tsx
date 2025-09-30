import { useEffect, useState, type ChangeEvent } from "react";
import type { Product } from "../../slides/ProductsSlice";
import axios from "axios";

interface ProductProps {
  onSubmit: (product: Product) => void;
}

export default function FormProduct({ onSubmit }: ProductProps) {
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDecription] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    price: "",
    description: "",
    file: "",
  });

  const validate = () => {
    const newErrors = { name: "", price: "", description: "", file: "" };
    let valid = true;

    if (!name.trim()) {
      newErrors.name = "Tên sản phẩm không được để trống";
      valid = false;
    }
    if (price <= 0) {
      newErrors.price = "Giá phải lớn hơn 0";
      valid = false;
    }
    if (!description.trim()) {
      newErrors.description = "Mô tả không được để trống";
      valid = false;
    }
    if (!file) {
      newErrors.file = "Vui lòng chọn ảnh";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const resetForm = () => {
    setName("");
    setDecription("");
    setImageUrl("");
    setPrice(0);
    setFile(null);
  };
  useEffect(() => {
  if (!file) return;
  const previewUrl = URL.createObjectURL(file);

  return () => {
    URL.revokeObjectURL(previewUrl);
  };
}, [file]);


  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const id = String(Date.now());
    if (!file) {
      alert("Vui lòng chọn file");
      return;
    }
    if (!validate()) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "demo-clounedinary");
    formData.append("cloud_name", "deyuvrsv9");
    try {
      const response = await axios.post(
        "https://api.cloudinary.com/v1_1/deyuvrsv9/image/upload",
        formData
      );

      if (response.status === 200) {
        const uploadedUrl = response.data.secure_url;
        setImageUrl(uploadedUrl);

        const newProduct: Product = {
          id,
          name,
          price,
          description,
          imageUrl: uploadedUrl,
        };

        onSubmit(newProduct);
        resetForm();
      } else {
        console.error("Upload failed", response);
        alert("Upload ảnh thất bại");
      }
    } catch (err) {
      console.error("Lỗi upload:", err);
      alert("Lỗi upload ảnh, kiểm tra console");
    }
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "22px",
          width: "500px",
          backgroundColor: "#FFFFFF",
          padding: " 32px 22px",
          boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
          borderRadius: "7px",
        }}
        action=""
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <label htmlFor="">Tên sản phẩm</label>
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            style={{ padding: "7px", borderRadius: "7px" }}
            type="text"
            name="nameProduct"
          />
          {errors.name && <div style={{color:"red"}} className="error-name">{errors.name}</div>}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <label htmlFor="">Giá</label>
          <input
            value={price}
            onChange={(e) => {
              setPrice(Number(e.target.value));
            }}
            style={{ padding: "7px", borderRadius: "7px" }}
            type="number"
            name="price"
          />
          {errors.price && <div style={{color:"red"}} className="error-price">{errors.price}</div>}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <label htmlFor="">Mô tả</label>
          <input
            value={description}
            onChange={(e) => {
              setDecription(e.target.value);
            }}
            style={{ padding: "7px", borderRadius: "7px" }}
            type="text"
            name="decription"
          />
          {errors.description && (
            <div style={{color:"red"}} className="error-decription">{errors.description}</div>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <label htmlFor="">Ảnh sản phẩm</label>
          <div>
            {file && (
              <img
                src={URL.createObjectURL(file)}
                alt="preview"
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                  marginTop: "10px",
                }}
              />
            )}
          </div>
          <input
            onChange={handleFile}
            style={{ padding: "7px", borderRadius: "7px" }}
            type="file"
            name="iamge"
          />
        </div>
        <button
          type="submit"
          style={{
            width: "150px",
            padding: "8px",
            backgroundColor: "#1677FF",
            color: "#fff",
            borderRadius: "8px",
            border: "none",
          }}
        >
          Thêm sản phẩm
        </button>
      </form>
    </div>
  );
}
