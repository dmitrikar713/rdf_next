"use client";
import { ColorSwatch } from "@mantine/core";
import c from "./colors.module.scss";
import { useAppSelector } from "@/providers";
import {
  findProductWithChangedAttribute,
  getAllAttributeOptionsByAttId,
} from "../utils";
import { useRouter } from "next/navigation";
import { AvlblVar } from "./itemOptions";

export const Colors = () => {
  const router = useRouter();
  const { isLoading, error, item } = useAppSelector((state) => state.product);
  if (isLoading || error) return "";

  if (!item?.variant.attribute_values.some((a) => a.attribute_type === "color"))
    return "";
  const atrId = item.variant.attribute_values.find(
    (atr) => atr.attribute_type === "color"
  )!.attribute_id;
  const colors = getAllAttributeOptionsByAttId(item, atrId);

  const isActive = (opt: {
    value: string;
    variant_id: number;
    available_variants: Array<AvlblVar>;
  }) =>
    opt.value ===
    item.variant.attribute_values.find(
      (atrval) => atrval.attribute_id === atrId
    )?.value;

  const hasFittingOption = (opt: {
    value: string;
    variant_id: number;
    available_variants: Array<AvlblVar>;
  }) => findProductWithChangedAttribute(opt.value, atrId, item) !== null;

  const options = colors.filter(
    (opt) => isActive(opt) || hasFittingOption(opt)
  );

  return (
    <div className={c.container}>
      <h4>Цвета</h4>
      <div className={c.list}>
        {options.map((color) => (
          <ColorSwatch
            key={color.value}
            withShadow
            classNames={c}
            style={{
              border: isActive(color) ? "3px solid white" : undefined,

              // borderRadius: "50%",
              // borderImageSlice: 1,
              // borderImageSource: "linear-gradient(45deg, #ff6b6b, #4ecdc4)",
              boxShadow: isActive(color) ? "0 0 4px 0 grey" : undefined,
            }}
            color={color.value}
            onClick={() => {
              router.push(
                "/shop/item?id=" +
                  findProductWithChangedAttribute(color.value, atrId, item)
              );
            }}
          />
        ))}
      </div>
    </div>
  );
};
