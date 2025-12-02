"use client";
import { useSearchParams } from "next/navigation";
import c from "./shopItem.module.scss";
import { Section } from "@/components/section/section";
import { BreadCrumbs } from "@/widgets/breadcrumbs/breadcrumbs";
import { ProductHero } from "./components/hero";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/providers";
import { FetchedItem, fetchSingleProduct } from "./productSlice";
import { ServerError } from "@/components";
import { Loader } from "@/components/loader";

export default function ShopItem() {
  const dispatch = useAppDispatch();
  const { item, isLoading, error } = useAppSelector((state) => state.product);
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  useEffect(() => {
    dispatch(fetchSingleProduct(id as string));
  }, [id]);

  if (isLoading) return <Loader />;
  if (error) return <ServerError />;

  const {
    variant: { title, description },
  } = item as FetchedItem;

  return (
    <div className={c.page}>
      <Section>
        {/* {JSON.stringify(item?.variant.product.category)} */}
        <BreadCrumbs
          shopItem={title}
          category={item?.variant.product.category}
        />
      </Section>
      <Section>
        <ProductHero />
        <h2>Описание и характеристика</h2>
        <p>{description}</p>
      </Section>
    </div>
  );
}
