import { MantineProvider as MantineProviderBase } from "@mantine/core";
import { ReactNode } from "react";
import { theme } from "./theme";

export const MantineProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  return <MantineProviderBase theme={theme}>{children}</MantineProviderBase>;
};
