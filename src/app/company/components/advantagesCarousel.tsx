"use client";

import { Carousel } from "@mantine/carousel";
import c from "./advantages.module.scss";

export const AdvantagesCarousel = ({
  advantages,
}: {
  advantages: Array<any>;
}) => {
  return (
    <Carousel
      slideSize="100%"
      withControls={false}
      withIndicators={true}
      style={{ height: "100%" }}
      height={"100%"}
      classNames={c}
      styles={{
        container: {
          paddingBottom: "50px",
        },
      }}
      emblaOptions={{ loop: true, slidesToScroll: 1 }}
    >
      {advantages.map((adv, index) => (
        <Carousel.Slide key={index}>
          <div className={c.bonusesContent}>
            <img src={adv.icon} alt="tabimg" />
            <h4>{adv.text}</h4>
            <p>{adv.subtitle}</p>
          </div>
        </Carousel.Slide>
      ))}
    </Carousel>
  );
};
