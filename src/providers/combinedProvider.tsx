"use client";
import { MantineProvider } from "./mantine";
import { ReduxProvider } from "./redux-toolkit";
import { TanstackProvider } from "./tanstack/provider";

export const CombinedProviders: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <ReduxProvider>
      <TanstackProvider>
        <MantineProvider>{children}</MantineProvider>
      </TanstackProvider>
    </ReduxProvider>
  );
};
