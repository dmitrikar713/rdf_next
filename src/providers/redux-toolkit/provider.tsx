"use client";
import { Provider } from "react-redux";
import { persistor, store } from "./store";
import { PersistGate } from "redux-persist/integration/react";

export const ReduxProvider: React.FC<{
  children: React.ReactNode;
  //   store: Store;
}> = ({
  children,
  // store
}) => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
};

// export const ReduxProvider: React.FC<{
//   children: React.ReactNode;
//   //   store: Store;
// }> = ({
//   children,
//   // store
// }) => {
//   return <Provider store={store}>{children}</Provider>;
// };
