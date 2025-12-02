"use client";
import { Checkbox, Button } from "@/components";
import c from "./items.module.scss";
import Trash from "@/assets/icons/trash-red.svg";
import Image from "next/image";
import { CartItem } from "./cartItem";
import { useAppDispatch, useAppSelector } from "@/providers";
import {
  clearCart,
  selectAll,
  setSuccess,
  toggleAllSelected,
} from "../cartSlice";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export const Items = () => {
  const router = useRouter();
  const items = useAppSelector((state) => state.cart.items);
  const allSelected = useAppSelector((state) => state.cart.allSelected);
  const success = useAppSelector((state) => state.cart.success);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (success) {
      dispatch(setSuccess(false));
      router.push("/success");
    }
  }, [success]);

  return (
    <div className={c.container}>
      <div className={c.top}>
        <Checkbox
          label="Выбрать всё"
          checked={allSelected}
          onChange={(e) => {
            dispatch(toggleAllSelected());
          }}
          className={c.checkAll}
        />
        <Button
          rightSection={<Image src={Trash} alt="trash" />}
          variant="transparent"
          onClick={() => dispatch(clearCart())}
          className={c.clearCart}
        >
          Очистить корзину
        </Button>
      </div>
      <div className={c.items}>
        {items.map((item, index) => (
          <CartItem
            key={index}
            checked={item.checked}
            ammount={item.ammount}
            item={item}
          />
        ))}
        {items.length === 0 && (
          <div style={{ width: "100%", height: "100%", padding: "25px" }}>
            Корзина пуста
          </div>
        )}
      </div>
    </div>
  );
};
