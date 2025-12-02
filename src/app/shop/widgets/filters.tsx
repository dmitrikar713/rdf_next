"use client";
import { Accordion, NumberInput, RangeSlider } from "@mantine/core";
import c from "./filters.module.scss";
import Image from "next/image";
import Plus from "@/assets/icons/plus.svg";
import { Checkbox, Button } from "@/components";
import { useAppDispatch, useAppSelector } from "@/providers";
import {
  fetchProducts,
  resetFilters,
  setFrom,
  setTo,
  toggleBrandId,
} from "../shopSlice";
import { Loader } from "@/components/loader";

export const Filters = ({
  brands,
  mobile,
  closeModal,
}: {
  brands: Array<any>;
  mobile: boolean | undefined;
  closeModal: () => void;
}) => {
  const { selectedBrandsIds, priceFrom, priceTo, minPrice, maxPrice } =
    useAppSelector((state) => state.shop);
  const dispatch = useAppDispatch();

  return (
    <div className={mobile ? c.wrapperMobile : c.wrapper}>
      <div className={c.container}>
        <Accordion
          chevron={<Image src={Plus} alt="minus" />}
          multiple
          defaultValue={["Prices", "Brands"]}
        >
          <Accordion.Item key={"Brands"} value={"Brands"}>
            <Accordion.Control>Бренд</Accordion.Control>
            <Accordion.Panel>
              <div className={c.brands}>
                {brands.length ? (
                  brands.map(({ id, title }: any) => (
                    <Checkbox
                      label={title}
                      key={id}
                      value={id}
                      onChange={() => {
                        dispatch(toggleBrandId(id));
                      }}
                      checked={selectedBrandsIds.includes(id)}
                    />
                  ))
                ) : (
                  <Loader />
                )}
              </div>
            </Accordion.Panel>
          </Accordion.Item>

          <Accordion.Item key={"Prices"} value={"Prices"}>
            <Accordion.Control>Цена</Accordion.Control>
            <Accordion.Panel>
              <div className={c.price}>
                <div className={c.numberInputs}>
                  <NumberInput
                    hideControls
                    placeholder="От"
                    value={String(priceFrom)}
                    onChange={(val) => dispatch(setFrom(val as number))}
                    min={minPrice}
                    disabled={maxPrice === minPrice}
                    style={{ flex: 1, minWidth: "150px" }}
                  />
                  <NumberInput
                    style={{ flex: 1, minWidth: "150px" }}
                    hideControls
                    max={maxPrice}
                    placeholder="До"
                    value={String(priceTo)}
                    onChange={(val) => dispatch(setTo(val as number))}
                    disabled={maxPrice === minPrice}
                  />
                </div>
                <RangeSlider
                  defaultValue={[
                    minPrice,
                    maxPrice === minPrice ? maxPrice + 10 : maxPrice,
                  ]}
                  onChangeEnd={(val) => {
                    dispatch(setFrom(val[0]));
                    dispatch(setTo(val[1]));
                  }}
                  value={[priceFrom, priceTo]}
                  minRange={500}
                  min={minPrice}
                  max={maxPrice === minPrice ? maxPrice + 10 : maxPrice}
                  classNames={c}
                  disabled={maxPrice === minPrice}
                />
              </div>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <div className={c.buttons}>
          <Button
            onClick={() => {
              dispatch(fetchProducts(1));
              if (mobile) closeModal();
            }}
          >
            Применить
          </Button>
          <Button
            variant="transparent"
            onClick={() => {
              dispatch(resetFilters());
            }}
          >
            Сбросить
          </Button>
        </div>
      </div>
    </div>
  );
};
