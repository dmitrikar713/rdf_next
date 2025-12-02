"use client";
import { Button } from "@/components/button/button";
import c from "./gridFooter.module.scss";
import { Pagination } from "@/components";
import { useAppDispatch, useAppSelector } from "@/providers";
import { fetchProducts, getTotalPages, moreProducts } from "../shopSlice";

export const GridFooter = () => {
  const { total, per_page, current_page, last_page } = useAppSelector(
    (state) => state.shop.pagination
  );
  const dispatch = useAppDispatch();
  return (
    <div className={c.container}>
      <p>
        Вы просмотрели{" "}
        {current_page === last_page ? total : per_page * current_page} из{" "}
        {total} товаров
      </p>
      {current_page !== last_page && (
        <Button className={c.button} onClick={() => dispatch(moreProducts())}>
          Показать еще
        </Button>
      )}

      <Pagination
        total={getTotalPages(total, per_page)}
        value={current_page}
        onChange={(val) => {
          dispatch(fetchProducts(val));
        }}
      />
    </div>
  );
};
