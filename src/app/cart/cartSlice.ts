import { Item } from "@/types/item";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import {
  initialValues as formInitialValues,
  type CartFormSchemaType,
} from "./widgets/form";
import { api } from "@/api";
import { removePhoneExtraSymbols } from "@/utils/removePhoneExtraSymbols";

export type cartSliceExtendedItemType = Item & {
  checked: boolean;
  ammount: number;
};
interface cartState {
  allSelected: boolean;
  items: Array<cartSliceExtendedItemType>;
  form: CartFormSchemaType;
  paymentOptionId: number;
  formIsValid: boolean;
  success: boolean;
  isLoading: boolean;
}

const initialState: cartState = {
  items: [],
  form: formInitialValues,
  allSelected: true,
  paymentOptionId: 1,
  formIsValid: false,
  success: false,
  isLoading: false,
};

export const createOrder = createAsyncThunk(
  "createOrder",
  async (_, thunkAPI) => {
    const state = thunkAPI.getState() as any;

    thunkAPI.dispatch(setSending(true));
    const {
      items,
      form: {
        name,
        adress,
        comment,
        deliveryOptionId,
        email,
        phone,
        termsOfService,
      },
      paymentOptionId,
    } = state.cart as cartState;

    const reqBody = {
      full_name: name,
      phone: removePhoneExtraSymbols(phone!),
      email: email,
      payment_method_id: paymentOptionId,
      delivery: {
        method_id: Number(deliveryOptionId),
        address: adress,
        comment: comment,
      },
      items: items
        .filter((i) => i.checked)
        .map((i) => ({
          variant_id: i.id,
          quantity: i.ammount,
        })),
    };
    const response = await api.post("/orders/create", {
      body: JSON.stringify(reqBody),
    });

    return response.data;
  }
);
export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItemToCart: (state, action: PayloadAction<Item>) => {
      const it = state.items.find((i) => i.id === action.payload.id);
      if (it) it.ammount++;
      else {
        state.items.push({ ...action.payload, checked: true, ammount: 1 });
      }
    },
    incrementItemAmmount: (state, action: PayloadAction<number>) => {
      const item = state.items.find((i) => i.id === action.payload);
      item!.ammount++;
    },
    decrementItemAmmount: (state, action: PayloadAction<number>) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item?.ammount !== 1) {
        item!.ammount--;
      }
    },
    removeitemFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
    setFormData: (state, action: PayloadAction<CartFormSchemaType>) => {
      state.form = action.payload;
    },
    selectAll: (state) => {
      state.allSelected = true;
      state.items.forEach((i) => {
        i.checked = true;
      });
    },
    deselectAll: (state) => {
      state.allSelected = false;
      state.items.forEach((i) => {
        i.checked = false;
      });
    },
    setPaymentOptionId: (state, action: PayloadAction<number>) => {
      state.paymentOptionId = action.payload;
    },
    toggleSelectItemById: (state, action: PayloadAction<number>) => {
      state.items.find((item) => item.id === action.payload)!.checked =
        !state.items.find((item) => item.id === action.payload)?.checked;
    },

    toggleAllSelected: (state) => {
      if (state.allSelected) {
        state.items.forEach((i) => {
          i.checked = false;
        });
        state.allSelected = false;
      } else {
        state.items.forEach((i) => {
          i.checked = true;
        });
        state.allSelected = true;
      }
    },
    setIsValid: (state, action: PayloadAction<boolean>) => {
      state.formIsValid = action.payload;
    },
    setSending: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setSuccess: (state, action: PayloadAction<boolean>) => {
      state.success = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(createOrder.fulfilled, (state, action) => {
      state.success = true;
      state.items = [];
      state.isLoading = false;
    });
    builder.addCase(createOrder.rejected, (state, action) => {
      window.alert("Не вышло отправить заказ. Попробуйте позже.");
    });
  },
});

export const {
  setSuccess,
  addItemToCart,
  removeitemFromCart,
  clearCart,
  incrementItemAmmount,
  decrementItemAmmount,
  setFormData,
  selectAll,
  deselectAll,
  toggleAllSelected,
  setPaymentOptionId,
  toggleSelectItemById,
  setIsValid,
  setSending,
} = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
