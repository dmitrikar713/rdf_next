import { CarouselItem } from "./components/carouselItem";
import { Section } from "@/components/section/section";
import { api } from "@/api";
import { ServerError } from "@/components";
import { Carousel } from "./components/carousel";
import c from "./oftenCarouesl.module.scss";
export const OftenCarousel = async () => {
  const response = await api.get("/menu/popular-variants");

  if (!response.success) {
    return <ServerError />;
  }

  const list = response?.data;

  return (
    <Section title="Часто покупаемые" className={c.section}>
      <Carousel list={list} />
    </Section>
  );
};
