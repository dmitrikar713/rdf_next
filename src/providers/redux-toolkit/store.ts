"use client";
import { cartReducer } from "@/app/cart/cartSlice";
import { productReducer } from "@/app/shop/item/productSlice";
import { shopReducer } from "@/app/shop/shopSlice";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { persistStore, persistReducer, PersistConfig } from "redux-persist";
import storage from "redux-persist/lib/storage";

// const preloadedState = loadFromLocalStorage();

// const rootReducer = combineReducers({
//   cart: cartReducer,
//   shop: shopReducer,
//   product: productReducer,
// });

// export const store = configureStore({
//   reducer: persistedReducer,
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware({
//       serializableCheck: false,
//     }),
// });

// export const persistor = persistStore(store);

const persistConfig = {
  key: "root",
  storage: storage,
  version: 1,
  whitelist: ["cart"],
};

const rootReducer = persistReducer(
  persistConfig,
  combineReducers({
    cart: cartReducer,
    shop: shopReducer,
    product: productReducer,
  })
);

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type Store = typeof store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
