"use client";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./client";

export const TanstackProvider: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
