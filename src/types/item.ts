export type Item = {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  imgUrl: string;
  isNew?: boolean | undefined;
  isDiscount?: boolean | undefined;
};
