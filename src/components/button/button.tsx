"use client";
import { Button as ButtonBase } from "@mantine/core";
import type { ButtonProps, ElementProps } from "@mantine/core";

export interface IButton
  extends ButtonProps,
    ElementProps<"button", keyof ButtonProps> {}

export function Button(props: IButton) {
  return (
    <ButtonBase
      style={{ borderRadius: "8px" }}
      {...props}
      color="#25262B"
      size="md"
    />
  );
}
