import { useEffect } from "react";
// import FormProduct from "./FormProduct";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { addData, deleteData, fetchData, type Product } from "../../slides/ProductsSlice";
import ListProduct from "./ListProduct";
import FormProduct from "./FormProduct";


export default function Layout() {
  const { products, status } = useSelector(
    (state: RootState) => state.products
  );
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchData());
  }, [dispatch]);

  if (status === "rejected") {
    console.log("lỗi nhé", status);
  }
  const handleSubmit = (product : Product) => {
    dispatch(addData(product))
  };

    const handleDelete = (product : Product) => {
    dispatch(deleteData(product.id))
  };
  return (
    <div
      style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <h1 style={{ textAlign: "left", width: "65%" }}>Quản lí sản phẩm</h1>
      <FormProduct onSubmit={handleSubmit}></FormProduct>

      <ListProduct onDelete={handleDelete} products={products}></ListProduct>
    </div>
  );
}
