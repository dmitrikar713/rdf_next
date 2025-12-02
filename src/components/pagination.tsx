import { Pagination as PaginationBase } from "@mantine/core";
import type { PaginationProps } from "@mantine/core";

export function Pagination(props: PaginationProps) {
  return <PaginationBase {...props} color="#25262B" size="lg" />;
}
