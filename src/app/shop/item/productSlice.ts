import { api } from "@/api";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type FetchedItem = {
  variant: {
    id: number;
    sku: string;
    title: string;
    description: string;
    price: number;
    quantity: any;
    is_active: number;
    is_popular: number;
    order: number;
    main_image: string;
    images: Array<{
      id: number;
      url: string;
      is_main: number;
      order: number;
    }>;
    attribute_values: Array<{
      attribute_id: number;
      attribute_type: string;
      attribute_title: string;
      value: string;
    }>;
    product: {
      id: number;
      title: string;
      brand: {
        id: number;
        title: string;
        logo: null;
        order: number;
        is_active: number;
      };
      category: {
        id: number;
        title: string;
        icon: string;
        order: number;
        is_active: number;
        is_main: number;
      };
    };
  };

  attributes: Array<{
    id: number;
    title: string;
    type: string;
    values: Array<{
      value: string;
      variant_id: number;
      available_variants: Array<{
        variant_id: number;
        attribute_values: Array<{
          attribute_id: number;
          attribute_type: string;
          attribute_title: string;
          value: string;
        }>;
      }>;
    }>;
  }>;
};

interface productState {
  item: FetchedItem | null;

  isLoading: boolean;
  error: boolean;
}

const initialState: productState = {
  item: null,
  isLoading: true,
  error: false,
};

export const fetchSingleProduct = createAsyncThunk(
  "fetchSingleProduct",
  async (id: string, thunkAPI) => {
    thunkAPI.dispatch(setLoading(true));
    const url = `/menu/product-variants/${id}`;
    const response = await api.get(url);

    return response.data;
  }
);

export const changeSingleProduct = createAsyncThunk(
  "fetchSingleProduct",
  async (id: string, thunkAPI) => {
    thunkAPI.dispatch(setLoading(true));
    const url = `/menu/product-variants/${id}`;
    const response = await api.get(url);

    return response.data;
  }
);

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<boolean>) => {
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchSingleProduct.fulfilled, (state, action) => {
      state.item = action.payload;

      state.isLoading = false;
    });
    builder.addCase(fetchSingleProduct.rejected, (state, action) => {
      state.error = true;
      state.isLoading = false;
    });
  },
});

export const { setLoading, setError } = productSlice.actions;

export const productReducer = productSlice.reducer;
