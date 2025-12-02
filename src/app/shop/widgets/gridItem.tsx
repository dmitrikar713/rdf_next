"use client";
import c from "./gridItem.module.scss";
import type { Item } from "@/types/item";
import { Button } from "@/components/button/button";
import { useAppDispatch, useAppSelector } from "@/providers";
import { addItemToCart } from "@/app/cart/cartSlice";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/utils/formatPrice";

export const Tags = ({
  isNew,
  isDiscount,
}: {
  isNew: boolean;
  isDiscount: boolean;
}) => {
  return (
    <div className={c.tagsWrapper}>
      <div className={c.tags}>
        {isNew && <span className={c.new}>Новинка</span>}
        {isDiscount && <span className={c.discount}>Скидка</span>}
      </div>
    </div>
  );
};

export const GridItem = (props: Item) => {
  const { id, title, price, imgUrl, isNew = false, isDiscount = false } = props;

  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.cart.items);
  const router = useRouter();

  const isInCart = items.some((i) => i.id === id);
  return (
    <div
      className={c.wrapper}
      onClick={() => {
        router.push("/shop/item?id=" + id);
      }}
    >
      <div className={c.container}>
        <Tags isDiscount={isDiscount} isNew={isNew} />

        <div className={c.imgContainer}>
          <img src={imgUrl} alt={id + "-img"} className={c.img} />
        </div>

        <div className={c.info}>
          <h3 className={c.title}>{title}</h3>
          <div className={c.prices}>
            <span className={c.priceCurrent}>
              {formatPrice(String(price))} ₽
            </span>
            {/* <span className={c.priceOld}>{oldPrice && `${oldPrice}`} ₽</span> */}
          </div>
        </div>

        {!isInCart ? (
          <div className={c.buttons}>
            <Button
              onClick={(e) => {
                e.stopPropagation();
                dispatch(addItemToCart(props));
              }}
            >
              В корзину
            </Button>
            <Button
              variant="transparent"
              onClick={(e) => {
                e.stopPropagation();
                dispatch(addItemToCart(props));
                router.push("/cart");
              }}
            >
              Быстрый заказ
            </Button>
          </div>
        ) : (
          <div className={c.buttons}>
            <Button
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                router.push("/cart");
              }}
            >
              В корзине
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
