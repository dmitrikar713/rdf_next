"use client";
import { Section } from "@/components/section/section";
import c from "./shop.module.scss";
import { BreadCrumbs } from "@/widgets/breadcrumbs/breadcrumbs";
import { Grid } from "./widgets/grid";
import { Filters } from "./widgets/filters";
import { Sort } from "./widgets/sort";
import { api } from "@/api";
import { IconButton, ServerError } from "@/components";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/providers";
import {
  clearBrandIds,
  fetchProducts,
  setBrandId,
  setCategoryId,
  setMinMaxPrices,
} from "./shopSlice";
import Image from "next/image";
import FilterIcon from "@/assets/icons/filter-mobile.svg";
import Cross from "@/assets/icons/cross.svg";

export default function ShopPage() {
  const params = useSearchParams();
  const dispatch = useAppDispatch();
  const { selectedSort } = useAppSelector((state) => state.shop);
  const categoryId = params.get("categoryId");
  const brandId = params.get("brandId");

  const [libs, setLibs] = useState<Array<any> | null>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  async function fetchLibs() {
    const brandsUrl = categoryId
      ? `/menu/categories/${categoryId}/brands-by-products`
      : `/menu/categories/brands`;

    const productsUrl = categoryId
      ? `/menu/categories/${categoryId}/product-variants`
      : "/menu/categories/product-variants";

    const responses = await Promise.all(
      ["/menu/static-filters", brandsUrl, "/menu/categories", productsUrl].map(
        (url) => api.get(url)
      )
    );

    if (!responses.every((r) => r.success)) {
      setLibs(null);
      return;
    }

    setLibs(responses as Array<any>);

    // МИН МАКС ЦЕНЫ
    const products = responses[3].data;
    const minPrice = products.sort((a: any, b: any) => a.price - b.price)[0]
      .price;
    const maxPrice = products.sort((a: any, b: any) => b.price - a.price)[0]
      .price;
    dispatch(setMinMaxPrices({ minPrice, maxPrice }));

    dispatch(setCategoryId(categoryId ? categoryId : null));
    if (brandId) {
      dispatch(setBrandId(Number(brandId)));
    } else {
      dispatch(clearBrandIds());
    }
    dispatch(fetchProducts(1));
  }

  useEffect(() => {
    fetchLibs();
  }, [categoryId, brandId]);

  useEffect(() => {
    if (libs != null) dispatch(fetchProducts(1));
  }, [selectedSort]);

  if (libs === null) return <ServerError />;

  const [responseSorts, responseBrands, responseAllCats, allProducts] =
    libs as any;

  const sortOptions = responseSorts?.data;
  const brands = responseBrands?.data;
  const pageTitle = responseAllCats?.data?.find(
    (cat: any) => cat.id === Number(categoryId)
  );

  return (
    <div className={c.page}>
      {mobileFiltersOpen ? (
        <div className={c.modal}>
          <div className={c.modalBg} />
          <div className={c.modalContainer}>
            <div className={c.closeButtonWrapper}>
              <IconButton
                variant="transparent"
                icon={Cross}
                onClick={() => setMobileFiltersOpen(false)}
              />
            </div>

            <Filters
              brands={brands || []}
              mobile={true}
              closeModal={() => setMobileFiltersOpen(false)}
            />
          </div>
        </div>
      ) : null}
      <Section noMB>
        <BreadCrumbs
          shopCat={{
            categoryId: categoryId as string,
            responseAllCats: responseAllCats?.data,
          }}
        />
      </Section>
      <Section className={c.desktopTopSection}>
        <div className={c.desktopTop}>
          <h1>{pageTitle?.title || "Все товары"}</h1>
          <div className={c.sortAndFilter}>
            <FilterButtonMobile onClick={() => setMobileFiltersOpen(true)} />
            <Sort sortOptions={sortOptions || []} />
          </div>
        </div>
      </Section>
      <Section noMT className={c.filtersGridSection}>
        <div className={c.container}>
          <Filters
            brands={brands || []}
            mobile={false}
            closeModal={() => setMobileFiltersOpen(false)}
          />
          <Grid />
        </div>
      </Section>
    </div>
  );
}

const FilterButtonMobile = ({ onClick }: { onClick: () => void }) => {
  return (
    <div className={c.filterButton} onClick={onClick}>
      <Image src={FilterIcon} alt="filter" />
      <span>Фильтры</span>
    </div>
  );
};
