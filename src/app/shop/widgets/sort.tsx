"use client";

import { Select } from "@mantine/core";
import c from "./sort.module.scss";
import Arrow from "@/assets/icons/sort-chevron.svg";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/providers";
import { setSort } from "../shopSlice";

export const Sort = ({
  sortOptions,
}: {
  sortOptions: Array<{
    id: number;
    title: string;
    slug: string;
    description: string;
    order: number;
    is_active: boolean;
  }>;
}) => {
  const sortSlug = useAppSelector((state) => state.shop.selectedSort);
  const dispatch = useAppDispatch();

  return (
    <>
      <Select
        value={sortSlug}
        onChange={(val) => {
          if (val) {
            dispatch(setSort(val as string));
          }
        }}
        data={sortOptions.map((so) => ({ label: so.title, value: so.slug }))}
        classNames={c}
        rightSection={<Image src={Arrow} alt="Arrow" />}
      />
    </>
  );
};
