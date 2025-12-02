"use client";
import { Button } from "@/components/button/button";
import { Tags } from "../../widgets/gridItem";
import c from "./itemConfig.module.scss";
import { Colors } from "./colors";
import { ItemOptions } from "./itemOptions";
import { useAppDispatch, useAppSelector } from "@/providers";
import { FetchedItem } from "../productSlice";
import { useRouter } from "next/navigation";
import { addItemToCart } from "@/app/cart/cartSlice";

export const ItemConfig = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isLoading, error, item } = useAppSelector((state) => state.product);
  const { items } = useAppSelector((state) => state.cart);
  if (isLoading || error || !item) return "";
  const {
    variant: { price, id, main_image, title },
  } = item as FetchedItem;

  return (
    <div className={c.container}>
      <div className={c.left}>
        <div>
          <Tags isNew={false} isDiscount={false} />
        </div>
        <h3 className={c.title}>{item.variant.title}</h3>
        <div className={c.variations}>
          <ItemOptions />
        </div>
      </div>
      <div className={c.right}>
        <div className={c.priceContainer}>
          <h4 className={c.price}>{price} руб</h4>
          {items.some((i) => i.id === id) ? (
            <Button
              onClick={() => {
                router.push("/cart");
              }}
              variant="outline"
            >
              В корзине
            </Button>
          ) : (
            <Button
              onClick={() =>
                dispatch(
                  addItemToCart({
                    id,
                    imgUrl: main_image,
                    price,
                    title,
                  })
                )
              }
            >
              Купить
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
