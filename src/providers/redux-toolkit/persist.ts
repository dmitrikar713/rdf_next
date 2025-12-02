import { Middleware } from "@reduxjs/toolkit";

export const localStorageMiddleware = ({ getState }: any) => {
  return (next: any) => (action: any) => {
    const result = next(action);
    localStorage.setItem("reduxState", JSON.stringify(getState()));
    return result;
  };
};

export const loadFromLocalStorage = () => {
  try {
    const serializedState = localStorage.getItem("reduxState");
    if (serializedState === null) return undefined;
    return JSON.parse(serializedState);
  } catch (e) {
    console.warn("Could not load state from localStorage", e);
    return undefined;
  }
};

export const createLocalStorageMiddleware = <T>(key: string): Middleware => {
  return (store: any) => (next: any) => (action: any) => {
    const result = next(action);

    if (typeof window !== "undefined") {
      const state = store.getState() as any;
      const sliceState = state[key];

      if (sliceState) {
        try {
          localStorage.setItem(key, JSON.stringify(sliceState));
        } catch (error) {
          console.error("Error saving to localStorage:", error);
        }
      }
    }

    return result;
  };
};
