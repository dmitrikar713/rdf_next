import { FetchedItem } from "./productSlice";
import _ from "lodash";

export function findProductWithChangedAttribute(
  val: string,
  attrId: number,
  data: FetchedItem
) {
  const curAttrs = data.variant.attribute_values;
  const attr = data.attributes.find((attr) => attr.id === attrId);
  const attrOption = attr?.values.find((option) => option.value === val);
  let variant;
  variant = attrOption?.available_variants.find((variant) => {
    const otherPropsAreSame = variant.attribute_values
      .filter((attrval) => attrval.attribute_id !== attrId)
      .every((attrval) => {
        const curAttr = curAttrs.find(
          (a) => a.attribute_id === attrval.attribute_id
        );
        return curAttr?.value === attrval.value;
      });

    const hasNeededAttrValue =
      variant.attribute_values.find(
        (attrval) => attrval.attribute_id === attrId
      )?.value === val;

    return otherPropsAreSame && hasNeededAttrValue;
  });

  if (!variant) {
    variant = attrOption?.available_variants.find((variant) => {
      const hasNeededAttrValue =
        variant.attribute_values.find(
          (attrval) => attrval.attribute_id === attrId
        )?.value === val;

      return hasNeededAttrValue;
    });
  }

  if (!variant) {
    return null;
  } else return variant.variant_id;
  // return findProductIdByAttributes(data, alteredAttributes(val, attrId, data));
}

export function alteredAttributes(
  value: string,
  attrId: number,
  data: FetchedItem
): Array<{
  attribute_id: number;
  attribute_type: string;
  attribute_title: string;
  value: string;
}> {
  const curAttrs = JSON.parse(JSON.stringify(data.variant.attribute_values));
  const targetAttr = curAttrs.find((attr: any) => attr.attribute_id === attrId);

  if (!targetAttr) {
    console.error("Не нашли атрибут для изменения ID atrr:", attrId);
    return [];
  }
  targetAttr.value = value;

  return curAttrs;
}

function areArraysEqual(arr1: any, arr2: any) {
  if (arr1.length !== arr2.length) return false;

  // Создаем копии массивов с отсортированными объектами для сравнения
  const sorted1 = _.sortBy(arr1);
  const sorted2 = _.sortBy(arr2);

  return _.isEqual(sorted1, sorted2);
}
export function findProductIdByAttributes(
  data: FetchedItem,
  attr_vals: Array<{
    attribute_id: number;
    attribute_type: string;
    attribute_title: string;
    value: string;
  }>
) {
  const allOptions: Array<{
    variant_id: number;
    attribute_values: Array<{
      attribute_id: number;
      attribute_type: string;
      attribute_title: string;
      value: string;
    }>;
  }> = [];

  data.attributes.forEach((atr) => {
    atr.values.forEach((atrVal) => {
      atrVal.available_variants.forEach((avVar) => {
        allOptions.push(avVar);
      });
    });
  });

  const res = allOptions.find((opt) => {
    const iseq = areArraysEqual(opt.attribute_values, attr_vals);
    return iseq;
  });

  if (!res) {
    return null;
  }

  return res?.variant_id;
}

export function getAllAttributeOptionsByAttId(
  data: FetchedItem,
  id: number
): Array<{
  value: string;
  variant_id: number;
  available_variants: Array<{
    variant_id: number;
    attribute_values: Array<{
      attribute_id: number;
      attribute_type: string;
      attribute_title: string;
      value: string;
    }>;
  }>;
}> {
  const attr = data.attributes.find((attr) => attr.id === id);
  if (!attr) {
    console.error("Не нашли аттрибут с опциями AtrId:", id);
    return [];
  }
  const options = attr.values;
  return options;
}
