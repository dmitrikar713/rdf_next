import { api } from "@/api";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

const PER_PAGE = 15;

interface shopState {
  categoryId: string | null;
  selectedBrandsIds: Array<number>;
  selectedSort: string;

  minPrice: number;
  maxPrice: number;

  priceFrom: number;
  priceTo: number;

  propsChanged: boolean;

  list: Array<any>;
  isLoading: boolean;
  error: boolean;
  pagination: {
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
}

const initialState: shopState = {
  selectedBrandsIds: [],
  selectedSort: "POPULAR",

  priceFrom: 0,
  priceTo: 100000000,
  minPrice: 0,
  maxPrice: 100000000,

  propsChanged: false,

  list: [],
  isLoading: true,
  error: false,
  categoryId: null,
  pagination: {
    current_page: 1,
    per_page: PER_PAGE,
    total: 15,
    last_page: 1,
  },
};
export function hasNextPage(
  totalItems: number,
  perPage: number,
  currentPage: number
): boolean {
  // Calculate total pages
  const totalPages = Math.ceil(totalItems / perPage);

  // Check if current page is less than total pages
  return currentPage < totalPages;
}
export function getTotalPages(totalItems: number, perPage: number) {
  // Handle edge cases: zero or negative values
  if (totalItems <= 0 || perPage <= 0) {
    return 0;
  }

  // Calculate total pages using Math.ceil to round up
  return Math.ceil(totalItems / perPage);
}
export const fetchProducts = createAsyncThunk(
  "fetchProducts",
  async (page: number = 1, thunkAPI) => {
    let paramsString = "";
    let paramsArr: string[] = [];
    let state = thunkAPI.getState() as any;
    thunkAPI.dispatch(setLoading(true));
    let {
      selectedBrandsIds,
      categoryId,
      priceFrom,
      priceTo,
      selectedSort,
      pagination: { current_page, per_page },
    } = state.shop as shopState;

    if (
      selectedBrandsIds.length ||
      priceFrom ||
      priceTo ||
      selectedSort ||
      per_page ||
      current_page
    ) {
      paramsString += "?";
    }
    if (selectedBrandsIds.length) {
      paramsArr.push(`brand_id=${selectedBrandsIds.join(",")}`);
    }
    if (priceFrom) {
      paramsArr.push(`price_from=${priceFrom}`);
    }
    if (priceTo) {
      paramsArr.push(`price_to=${priceTo}`);
    }
    if (selectedSort) {
      paramsArr.push(`static_filter=${selectedSort}`);
    }

    paramsArr.push(`page=${page}`);

    if (per_page) {
      paramsArr.push(`per_page=${per_page}`);
    }

    paramsString += paramsArr.join("&");

    const url = categoryId
      ? `/menu/categories/${categoryId}/product-variants${paramsString}`
      : `/menu/categories/product-variants${paramsString}`;

    const response = await api.get(url);

    return response;
  }
);
export const moreProducts = createAsyncThunk(
  "moreProducts",
  async (_, thunkAPI) => {
    let paramsString = "";
    const paramsArr: string[] = [];
    const state = thunkAPI.getState() as any;
    thunkAPI.dispatch(setLoading(true));
    const {
      selectedBrandsIds,
      categoryId,
      priceFrom,
      priceTo,
      selectedSort,
      propsChanged,
      pagination: { current_page, per_page, last_page, total },
    } = state.shop as shopState;
    if (current_page === last_page) return null;

    if (
      selectedBrandsIds.length ||
      priceFrom ||
      priceTo ||
      selectedSort ||
      current_page ||
      per_page
    ) {
      paramsString += "?";
    }
    if (selectedBrandsIds.length) {
      paramsArr.push(`brand_id=${selectedBrandsIds.join(",")}`);
    }
    if (priceFrom) {
      paramsArr.push(`price_from=${priceFrom}`);
    }
    if (priceTo) {
      paramsArr.push(`price_to=${priceTo}`);
    }
    if (selectedSort) {
      paramsArr.push(`static_filter=${selectedSort}`);
    }
    if (current_page) {
      paramsArr.push(`page=${propsChanged ? 1 : current_page + 1}`);
    }
    if (per_page) {
      paramsArr.push(`per_page=${per_page}`);
    }
    paramsString += paramsArr.join("&");

    const url = categoryId
      ? `/menu/categories/${categoryId}/product-variants${paramsString}`
      : `/menu/categories/product-variants${paramsString}`;

    const response = await api.get(url);

    return response;
  }
);

export const shopSlice = createSlice({
  name: "shop",
  initialState,
  reducers: {
    setCategoryId: (state, action: PayloadAction<string | null>) => {
      state.categoryId = action.payload;
      state.propsChanged = true;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<boolean>) => {
      state.error = action.payload;
    },
    setList: (state, action: PayloadAction<Array<any>>) => {
      state.list = action.payload;
    },

    setFrom: (state, action: PayloadAction<number>) => {
      state.priceFrom = action.payload;
      state.propsChanged = true;
    },
    setTo: (state, action: PayloadAction<number>) => {
      state.priceTo = action.payload;
      state.propsChanged = true;
    },
    removeBrandId: (state, action: PayloadAction<number>) => {
      state.selectedBrandsIds = state.selectedBrandsIds.filter(
        (b) => b !== action.payload
      );
    },
    addBrandId: (state, action: PayloadAction<number>) => {
      state.selectedBrandsIds.push(action.payload);
      state.propsChanged = true;
    },
    setBrandId: (state, action: PayloadAction<number>) => {
      state.selectedBrandsIds = [action.payload];
      state.propsChanged = true;
    },
    clearBrandIds: (state) => {
      state.selectedBrandsIds = [];
      state.propsChanged = true;
    },
    toggleBrandId: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      if (state.selectedBrandsIds.includes(id)) {
        state.selectedBrandsIds = state.selectedBrandsIds.filter(
          (b) => b !== action.payload
        );
      } else {
        state.selectedBrandsIds.push(action.payload);
      }
      state.propsChanged = true;
    },
    setSort: (state, action: PayloadAction<string>) => {
      state.selectedSort = action.payload;
      state.propsChanged = true;
    },
    resetFilters: (state) => {
      return {
        ...state,
        minPrice: state.minPrice,
        maxPrice: state.maxPrice,
        priceFrom: state.minPrice,
        priceTo: state.maxPrice,
        selectedBrandsIds: [],
        propsChanged: true,
      };
    },
    setMinMaxPrices: (
      state,
      action: PayloadAction<{ minPrice: number; maxPrice: number }>
    ) => {
      state.minPrice = action.payload.minPrice;
      state.priceFrom = action.payload.minPrice;
      state.maxPrice = action.payload.maxPrice;
      state.priceTo = action.payload.maxPrice;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.list = action.payload.data as Array<any>;

      state.pagination = action.payload.pagination;
      state.isLoading = false;
      state.error = false;
      state.propsChanged = false;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.error = true;
      state.isLoading = false;
    });

    builder.addCase(moreProducts.fulfilled, (state, action) => {
      state.list = state.propsChanged
        ? action.payload.data
        : [...state.list, ...(action.payload.data as Array<any>)];
      state.pagination = action.payload.pagination;

      state.error = false;
      state.propsChanged = false;
      state.isLoading = false;
    });

    builder.addCase(moreProducts.rejected, (state, action) => {
      state.error = true;
      state.isLoading = false;
    });
  },
});

export const {
  setFrom,
  setTo,
  removeBrandId,
  addBrandId,
  resetFilters,
  setSort,
  toggleBrandId,
  setCategoryId,
  setLoading,
  setError,
  setList,
  setBrandId,
  clearBrandIds,
  setMinMaxPrices,
} = shopSlice.actions;

export const shopReducer = shopSlice.reducer;
