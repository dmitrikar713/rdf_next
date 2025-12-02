import { Text as TextBase } from "@mantine/core";
import type { TextProps, ElementProps } from "@mantine/core";

export interface IText extends TextProps, ElementProps<"p", keyof TextProps> {}

export function Text(props: IText) {
  return <TextBase {...props} color="#25262B" size="" />;
}
