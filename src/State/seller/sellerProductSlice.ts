import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../config/Api";
import { Product } from "../../types/ProuductTypes";

export const fetchSellerProducts = createAsyncThunk<Product[],any>(
    "sellerProduct/fetchSellerProducts",
    async(jwt,{rejectWithValue})=>{
        try {
            const  response = await api.get(`/api/sellers/products`,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            })
            const data =response.data;
            console.log("Seller Products ",response.data);
            return data;
        } catch (error) {
            console.log("error - - -", error);
            throw error;
        }
    }
)

export const updateProduct = createAsyncThunk(
    "seller/updateProduct",

    async (
        {
            productId,
            request
        }: {
            productId: number;
            request: any;
        },
        { rejectWithValue }
    ) => {
        try {

            const jwt = localStorage.getItem("jwt");
            console.log("Updating product with ID:", productId, "Request data:", request);
            const response = await api.put(
                `/api/sellers/products/${productId}`,
                request,
                {
                    headers: {
                        Authorization: `Bearer ${jwt}`
                    }
                }
            );
            console.log("Product updated successfully:", response.data);
            return response.data;

        } catch (error: any) {

            return rejectWithValue(
                error.response?.data?.message
            );

        }
    }
);

export const createProduct = createAsyncThunk<Product,{request:any, jwt:string | null}>(
    "sellerProduct/createProduct",
    async(args,{rejectWithValue})=>{
        const {request, jwt}= args;
        try {
            const  response = await api.post(`/api/sellers/products`, request,{
                headers:{
                    Authorization:`Bearer ${jwt}`
                }
            })
            console.log("product created ", response.data);
            const data =response.data;
            return data;
        } catch (error) {
            console.log("error - - -", error);
            // throw error;
        }
    }
)

interface SellerProductState{
    products:Product[];
    loading:boolean;
    error:string|null|undefined;

}

const initialState: SellerProductState = {
    products:[],
    loading:false,
    error:null,
}

const sellerProductSlice = createSlice({
    name:"sellerProduct",
    initialState,
    reducers:{
        
    },
    extraReducers: (builder) => {
    builder
        .addCase(fetchSellerProducts.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(fetchSellerProducts.fulfilled, (state, action) => {
            state.loading = false;
            state.products = action.payload;
        })
        builder.addCase(fetchSellerProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        })
        builder.addCase(createProduct.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(createProduct.fulfilled, (state, action) => {
            state.loading = false;
            state.products.push(action.payload);
        })
        builder.addCase(createProduct.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        })
        // =========================
// UPDATE PRODUCT
// =========================

.addCase(updateProduct.pending, (state) => {
    state.loading = true;
    state.error = null;
})

.addCase(updateProduct.fulfilled, (state, action) => {
    state.loading = false;

    state.products = state.products.map((product) =>
        product.id === action.payload.id
            ? action.payload
            : product
    );
})

.addCase(updateProduct.rejected, (state, action) => {
    state.loading = false;
    state.error = action.payload as string;
})
    }
})

export default sellerProductSlice.reducer;