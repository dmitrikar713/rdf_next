"use client";
import { api } from "@/api";
import { Autocomplete } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback, useMemo } from "react";
import c from "../header.module.scss";
import SearchIcon from "@/assets/icons/search2.svg";
import Image from "next/image";

interface AutocompleteWithQueryProps {
  queryKey?: string;
  debounceTimeout?: number;
}

export function SearchField({
  queryKey = "qq",
  debounceTimeout = 2000,
}: AutocompleteWithQueryProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedQuery(query);
      setIsTyping(false);
    }, debounceTimeout);

    return () => clearTimeout(timeoutId);
  }, [query]);

  const { data, isLoading, isError } = useQuery({
    queryKey: [queryKey, debouncedQuery],
    queryFn: async () => {
      const response = await api.get(
        `/menu/search/product-variants?query=${debouncedQuery}&limit=5`
      );

      return response.data;
    },
    placeholderData: [],
  });

  const handleInputChange = useCallback((value: string) => {
    setIsTyping(true);
    setQuery(value);
  }, []);

  const handleOptionSubmit = (value: string) => {
    router.push(
      "/shop/item?id=" + data.find((item: any) => item.title === value).id
    );
  };

  const showLoading = useMemo(
    () => isLoading || isTyping,
    [isTyping, isLoading]
  );
  const options = useMemo(
    () => JSON.parse(JSON.stringify(data)).map((o: any) => o.title),
    [data]
  );

  function list() {
    if (query === "") return [];
    if (showLoading) return [{ value: "Загрузка...", disabled: true }];
    if (!options.length)
      return [{ value: "Нет подходящих товаров", disabled: true }];
    return options;
  }

  return (
    <>
      <Autocomplete
        style={{ height: "40px", flex: "1", borderRadius: "20px" }}
        className={c.search}
        classNames={c}
        placeholder={"Введите текст поиска"}
        data={list()}
        value={query}
        onChange={handleInputChange}
        onOptionSubmit={handleOptionSubmit}
        error={isError ? "Ошибка загрузки данных" : undefined}
        rightSection={<Image src={SearchIcon} alt={"search"} />}
        filter={({ options }) => {
          return options;
        }}
        styles={{
          input: {
            borderColor: isError ? "red" : undefined,
          },
        }}
      />
    </>
  );
}
