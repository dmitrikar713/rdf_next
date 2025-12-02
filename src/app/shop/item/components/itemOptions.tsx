"use client";
import { Button } from "@/components/button/button";
import c from "./itemOptions.module.scss";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/providers";
import { findProductWithChangedAttribute } from "../utils";
import { FetchedItem } from "../productSlice";
import { Colors } from "./colors";

export const ItemOptions = () => {
  const { isLoading, error, item } = useAppSelector((state) => state.product);
  if (isLoading || error || !item) return "";

  if (item?.variant.attribute_values.length === 0) return "";

  return (
    <div className={c.container}>
      {item.attributes.map((attr) =>
        attr.type === "color" ? (
          <Colors key={attr.id} />
        ) : (
          <Attribute attr={attr} data={item} key={attr.id} />
        )
      )}
    </div>
  );
};

export type AvlblVar = {
  variant_id: number;
  attribute_values: Array<{
    attribute_id: number;
    attribute_type: string;
    attribute_title: string;
    value: string;
  }>;
};
const Attribute = ({
  attr,
  data,
}: {
  attr: {
    id: number;
    title: string;
    type: string;
    values: Array<{
      value: string;
      variant_id: number;
      available_variants: Array<AvlblVar>;
    }>;
  };
  data: FetchedItem;
}) => {
  const router = useRouter();

  const isActive = (opt: {
    value: string;
    variant_id: number;
    available_variants: Array<AvlblVar>;
  }) =>
    opt.value ===
    data.variant.attribute_values.find(
      (atrval) => atrval.attribute_id === attr.id
    )?.value;

  const hasFittingOption = (opt: {
    value: string;
    variant_id: number;
    available_variants: Array<AvlblVar>;
  }) => findProductWithChangedAttribute(opt.value, attr.id, data) !== null;
  const options = attr.values.filter((opt) => {
    return isActive(opt) || hasFittingOption(opt);
  });

  return (
    <div className={c.singleAttr}>
      <h4>{attr.title}</h4>
      <div className={c.list}>
        {options.map((opt) => (
          <Button
            key={opt.variant_id}
            onClick={
              !isActive(opt)
                ? () => {
                    const id = findProductWithChangedAttribute(
                      opt.value,
                      attr.id,
                      data
                    );
                    const url = "/shop/item?id=" + id;
                    router.push(url);
                  }
                : undefined
            }
            variant={
              opt.value ===
              data.variant.attribute_values.find(
                (atrval) => atrval.attribute_id === attr.id
              )?.value
                ? "filled"
                : "outline"
            }
          >
            {opt.value}
          </Button>
        ))}
      </div>
    </div>
  );
};
