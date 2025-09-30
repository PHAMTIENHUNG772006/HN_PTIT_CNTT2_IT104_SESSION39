import { configureStore } from "@reduxjs/toolkit";
import  ProductsSlice  from "../slides/ProductsSlice";



export const stores = configureStore({
    reducer : {
        products: ProductsSlice
    }
})


export type RootState = ReturnType<typeof stores.getState>;
export type AppDispatch = typeof stores.dispatch;