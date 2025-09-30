import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

interface ProductState {
  products: Product[];
  status: "idle" | "pending" | "fulfilled" | "rejected";
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  status: "idle",
  error: null,
};

export const fetchData = createAsyncThunk<Product[]>(
  "products/fetchData",
  async () => {
      const res = await axios.get("http://localhost:8080/products");
      return res.data;
  }
);

export const addData = createAsyncThunk<Product,Product>(
  "products/addData",
  async (product) => {
      const res = await axios.post("http://localhost:8080/products",product);
      return res.data;
  }
);

export const deleteData = createAsyncThunk<string,string>(
  "products/deleteData",
  async (id) => {
      await axios.delete(`http://localhost:8080/products/${id}`);
      return id;
  }
);

const ProductSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.products = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.payload as string;
      })
      .addCase(addData.pending, (state) => {
        state.status = "pending";
      })
      .addCase(addData.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.products.push(action.payload)
      })
      .addCase(deleteData.pending, (state) => {
        state.status = "pending";
      })
      .addCase(deleteData.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.products = state.products.filter((product) => product.id !== action.payload)
      })
  },
});

export default ProductSlice.reducer;
