import React from "react";
import type { Product } from "../../slides/ProductsSlice";

interface ProductProps {
  products: Product[];
  onDelete: (product : Product) => void
}

export default function ListProduct({ products, onDelete }: ProductProps) {
  return (
    <div  style={{display : "flex", flexWrap: "wrap"}}>
      {products.map((product) => (
        <div key={product.id} className="card">
          <img src={product.imageUrl} className="card-image" />
          <div className="card-content">
            <h2 className="card-title">
              {product.name} - {product.price.toLocaleString()} đ
            </h2>
            <p className="card-description">{product.description}</p>
            <button onClick={() => {onDelete(product)}} className="delete-button" >
              Xoá
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
