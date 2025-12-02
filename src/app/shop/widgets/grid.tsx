"use client";
import c from "./grid.module.scss";
import { GridItem } from "./gridItem";
import { GridFooter } from "./gridFooter";
import { ServerError } from "@/components";
import { useAppSelector } from "@/providers";
import { Loader } from "@/components/loader";

export const Grid = () => {
  const { isLoading, error, list } = useAppSelector((state) => state.shop);

  if (isLoading) return <Loader />;
  if (error) return <ServerError />;
  if (!list || list.length === 0)
    return (
      <div
        style={{
          width: "100%",
          padding: "25px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        Нет подходящих товаров.
      </div>
    );
  return (
    <div className={c.wrapper}>
      <div className={c.grid}>
        {list.map(({ id, title, price, image }: any, index) => (
          <GridItem
            key={index}
            id={id}
            imgUrl={image}
            price={price}
            title={title}
          />
        ))}
      </div>

      <GridFooter />
    </div>
  );
};
