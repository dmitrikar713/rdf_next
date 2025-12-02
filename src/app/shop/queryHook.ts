// hooks/useProductsQuery.ts
"use client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ReadonlyURLSearchParams } from "next/navigation";
import { api } from "@/api";

interface ProductsQueryParams {
  static_filter?: string | undefined;
  brand_id?: number | undefined;
  price_from?: number | undefined;
  price_to?: number | undefined;
}

const fetchProducts = async (params: ProductsQueryParams) => {
  const queryString = new URLSearchParams(
    Object.entries(params)
      .filter(([_, value]) => value !== undefined && value !== "")
      .map(([key, value]) => [key, String(value)])
  ).toString();

  const response = await api.get(
    `/menu/categories/1/product-variants?${queryString}`
  );
  if (!response.ok) throw new Error("Network response was not ok");
  return response.json();
};

export const useProductsQuery = (initialData: ReadonlyURLSearchParams) => {
  const queryParams: ProductsQueryParams = {
    static_filter: initialData.get("static_filter") || undefined,
    brand_id: Number(initialData.get("brand_id")) || undefined,
    price_from: Number(initialData.get("price_from")) || undefined,
    price_to: Number(initialData.get("price_to")) || undefined,
  };

  const [searchParams, setSearchParams] = useState<any>(queryParams);
  const queryClient = useQueryClient();

  // Используем query key на основе параметров
  const queryKey = ["products", queryParams];

  const query = useQuery({
    queryKey,
    queryFn: () => fetchProducts(queryParams),
  });

  // Функция для обновления параметров
  const updateQueryParams = (newParams: Partial<ProductsQueryParams>) => {
    const currentParams = searchParams;
    const updatedParams = { ...currentParams, ...newParams };

    Object.keys(updatedParams).forEach((key) => {
      if (
        (updatedParams as any)[key] === undefined ||
        (updatedParams as any)[key] === "" ||
        (updatedParams as any)[key] === null
      ) {
        delete (updatedParams as any)[key];
      }
    });

    setSearchParams(updatedParams);
  };

  // Функция для принудительного обновления данных
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["products"] });
  };

  return {
    ...query,
    queryParams,
    updateQueryParams,
    refresh,
  };
};
