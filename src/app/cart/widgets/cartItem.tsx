"use client";
import Image from "next/image";
import c from "./cartItem.module.scss";
import { Item } from "@/types/item";
import { Checkbox, IconButton } from "@/components";
import { Tags } from "@/app/main/widgets/often-carousel/components/carouselItem";
import Minus from "@/assets/icons/minus.svg";
import Plus from "@/assets/icons/plus.svg";
import Cross from "@/assets/icons/cross-red.svg";
import { useAppDispatch } from "@/providers";
import {
  decrementItemAmmount,
  incrementItemAmmount,
  removeitemFromCart,
  toggleSelectItemById,
} from "../cartSlice";
import { formatPrice } from "@/utils/formatPrice";
import { useRouter } from "next/navigation";

export type CartItem = {
  checked: boolean;
  ammount: number;
  item: Item;
};

export const CartItem = ({ ammount, item, checked }: CartItem) => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const openItemDetailsPage = () => {
    router.push("/shop/item?id=" + item.id);
  };

  const AmmountCounter = () => (
    <div className={c.counter}>
      <IconButton
        icon={Minus}
        onClick={() => dispatch(decrementItemAmmount(item.id))}
        variant="transparent"
      />
      {ammount}
      <IconButton
        icon={Plus}
        onClick={() => dispatch(incrementItemAmmount(item.id))}
        variant="transparent"
      />
    </div>
  );

  const ProductImage = () => (
    <div className={c.imgWrapper} onClick={openItemDetailsPage}>
      <Tags isNew={item.isNew} isDiscount={item.isDiscount} />
      <img src={item.imgUrl} alt="category" className={c.img} />
    </div>
  );

  const Check = () => (
    <Checkbox
      checked={checked}
      onChange={() => {
        dispatch(toggleSelectItemById(item.id));
      }}
    />
  );
  const Title = () => (
    <p className={c.name} onClick={openItemDetailsPage}>
      {item.title}
    </p>
  );

  const RemoveIcon = () => (
    <IconButton
      icon={Cross}
      onClick={() => {
        dispatch(removeitemFromCart(item.id));
      }}
      variant="transparent"
    />
  );

  const Price = () => (
    <p className={c.price}>{formatPrice(String(item.price))} ₽</p>
  );

  return (
    <div className={c.wrapper}>
      <div className={c.container}>
        <div className={c.checkboxContainer}>
          <Check />
        </div>
        <ProductImage />
        <div className={c.center}>
          <Title />
          <AmmountCounter />
          <Price />
        </div>
        <RemoveIcon />
      </div>

      <div className={c.containerMobile}>
        <div className={c.top}>
          <ProductImage />
          <Title />
          <RemoveIcon />
        </div>
        <div className={c.bottom}>
          <AmmountCounter />
          <Price />
        </div>
      </div>
    </div>
  );
};
