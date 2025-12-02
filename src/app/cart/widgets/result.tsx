"use client";
import { RadioGroup } from "@mantine/core";
import c from "./result.module.scss";
import { Radio, Button } from "@/components";
import { api } from "@/api";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/providers";
import {
  cartSliceExtendedItemType,
  createOrder,
  setPaymentOptionId,
} from "../cartSlice";
import { formatPrice } from "@/utils/formatPrice";

interface IResult {
  paymentOptions: Array<{
    id: number;
    title: string;
    slug: string;
    order: number;
  }>;
  deliveryOptions: Array<{
    id: number;
    title: string;
    slug: string;
    price: number;
    order: number;
    is_address: number;
    placeholder: string;
  }>;
}

type TotalsValues = {
  productsAmm: number;
  productsSum: number;
  deliveryMethod: string;
  deliveryPrice: number;
  total: number;
};

export const Result: React.FC<IResult> = ({
  paymentOptions,
  deliveryOptions,
}) => {
  const dispatch = useAppDispatch();
  const [totals, setTotals] = useState<TotalsValues | null>(null);
  const productsAmm = totals?.productsAmm || "";
  const productsSum = totals?.productsSum || "";
  const deliveryMethod = totals?.deliveryMethod || "";
  const total = totals?.total || "";
  const deliveryPrice = totals?.deliveryPrice;

  const cartState = useAppSelector((state) => state.cart);
  const formIsValid = useAppSelector((state) => state.cart.formIsValid);
  const deliveryOptionId = useAppSelector(
    (state) => state.cart.form.deliveryOptionId
  );
  const { paymentOptionId, items } = cartState;

  async function updateCalc() {
    if (!cartState.items.length) return;
    const itemsToTotalItemsAmm = (
      items: Array<cartSliceExtendedItemType>
    ): number => {
      let amm = 0;
      items.forEach((i) => {
        amm += i.ammount;
      });
      return amm;
    };
    const response = await api.post("/orders/calculate", {
      body: JSON.stringify({
        delivery: {
          method_id: cartState.form.deliveryOptionId,
        },
        items: cartState.items
          .filter((i) => i.checked)
          .map((i) => ({
            variant_id: i.id,
            quantity: i.ammount,
          })),
      }),
    });
    if (!response.success) {
      console.error("Не смогли посчитать сумму.");
      return;
    }
    const data = response.data;
    setTotals({
      deliveryMethod:
        deliveryOptions.find(
          (o) => String(o.id) === cartState.form.deliveryOptionId
        )?.title || "Ошибка",
      deliveryPrice: data.delivery_price,
      productsAmm: itemsToTotalItemsAmm(cartState.items),
      productsSum: data.total_items_price,
      total: data.total_price,
    });
  }

  useEffect(() => {
    if (productsAmm) {
      updateCalc();
    }
  }, [items, deliveryOptionId]);

  useEffect(() => {
    updateCalc();
  }, []);

  if (cartState.items.length === 0) return null;

  return (
    <div className={c.container}>
      <span className={c.dividerTop}></span>
      <div className={c.sums}>
        <div className={c.sumItem}>
          <p>Всего товаров: {productsAmm} </p>
          <p>{formatPrice(String(productsSum))} ₽</p>
        </div>
        <div className={c.sumItem}>
          <p>{deliveryMethod}</p>
          <p>{formatPrice(String(deliveryPrice))} ₽</p>
        </div>
        <div className={c.sum}>
          <p>К оплате:</p>
          <p>{formatPrice(String(total))} ₽</p>
        </div>
      </div>
      <span className={c.divider}></span>

      <div className={c.waytopay}>
        <h3>Способ оплаты</h3>
        <RadioGroup
          required
          className={c.radioGroup}
          defaultValue={paymentOptions[0].slug}
          value={String(paymentOptionId)}
          onChange={(e) => {
            dispatch(setPaymentOptionId(Number(e)));
          }}
        >
          <div className={c.radioGroup}>
            {paymentOptions.map((o) => (
              <Radio key={o.slug} value={String(o.id)} label={o.title} />
            ))}
          </div>
        </RadioGroup>
      </div>
      <Button
        fullWidth
        style={{ marginTop: "32px" }}
        onClick={() => {
          dispatch(createOrder());
        }}
        disabled={items.length === 0 || !formIsValid}
      >
        Оставить заявку
      </Button>
    </div>
  );
};
