import { Switch as SwitchBase } from "@mantine/core";
import type { SwitchProps } from "@mantine/core";

export function Switch(props: SwitchProps) {
  return (
    <SwitchBase
      {...props}
      color="#25262B"
      radius={4}
      withThumbIndicator={false}
    />
  );
}
