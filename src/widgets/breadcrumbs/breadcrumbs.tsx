"use client";
import { Breadcrumbs, Anchor } from "@mantine/core";
import { usePathname } from "next/navigation";
import c from "./breadcrumbs.module.scss";
import Sep from "@/assets/icons/breadcrumb-separator.svg";
import Image from "next/image";

export const BreadCrumbs = ({
  shopItem = undefined,
  category = undefined,
  shopCat = undefined,
}: {
  shopItem?: string;
  category?: {
    id: number;
    title: string;
    icon: string;
    order: number;
    is_active: number;
    is_main: number;
  };
  shopCat?: { categoryId: string; responseAllCats: any };
}) => {
  const pathname = usePathname();

  const arr: Array<{
    href: string | undefined;
    title: string;
    disabled: boolean;
  }> = [
    {
      href: "/",
      title: "Главная",
      disabled: false,
    },
  ];

  if (shopItem) {
    arr.push({
      href: "/shop?categoryId=" + category!.id,
      title: category!.title,
      disabled: false,
    });
    arr.push({
      href: undefined,
      title: shopItem,
      disabled: false,
    });
  } else if (shopCat) {
    arr.push({
      href: undefined,
      title: shopCat?.responseAllCats?.find((cat: any) => {
        const res = cat.id == shopCat.categoryId;
        return res;
      })?.title,
      disabled: false,
    });
  } else {
    arr.push({
      href: "/shop",
      title: "Магазин",
      disabled: false,
    });
  }

  arr[arr.length - 1].disabled = true;

  const items2 = arr.map(({ href, title, disabled }) => (
    <Anchor href={href} key={href} aria-disabled={disabled}>
      {title}
    </Anchor>
  ));

  return (
    <Breadcrumbs
      separator={<Image src={Sep.src} alt="separator" width={16} height={16} />}
      classNames={c}
    >
      {items2}
    </Breadcrumbs>
  );
};
