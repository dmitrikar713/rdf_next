import { Tags } from "../../widgets/gridItem";
import c from "./hero.module.scss";
import { ImageSlider } from "./imageSlider";
import { ItemConfig } from "./itemConfig";
export const ProductHero = () => {
  return (
    <div className={c.container}>
      <ImageSlider />
      <ItemConfig />
    </div>
  );
};
