"use client";
import { useRouter } from "next/navigation";
import c from "./category.module.scss";

export interface ICategory {
  name: string;
  brands: string[];
  imgUrl: string;
  id: number;
}

export const Category = ({ id, name, brands, imgUrl }: ICategory) => {
  const router = useRouter();
  return (
    <div
      className={c.container}
      onClick={() => {
        router.push(`/shop?categoryId=${id}`);
      }}
    >
      <img src={imgUrl} alt="category" className={c.img} />
      <h3 className={c.name}>{name}</h3>
      <div className={c.brands}>
        {brands.map((brand: any, index) => (
          <span
            key={index}
            className={c.brand}
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/shop?categoryId=${id}&brandId=${brand.id}`);
            }}
          >
            {brand.title}
          </span>
        ))}
      </div>
    </div>
  );
};
