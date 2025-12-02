"use client";
import { BulletPoint } from "@/components";
import { Carousel } from "@mantine/carousel";
import c from "./order.module.scss";

export const OrderCarousel = ({ points }: { points: Array<any> }) => {
  return (
    <Carousel
      slideSize="100%"
      withControls={false}
      withIndicators={true}
      style={{ height: "100%" }}
      height={"100%"}
      className={c.orderCarousel}
      classNames={c}
      styles={{
        container: {
          paddingBottom: "50px",
        },
      }}
      emblaOptions={{ loop: true, slidesToScroll: 1 }}
    >
      {(points as Array<any>).map((adv, index) => (
        <Carousel.Slide key={index}>
          <BulletPoint
            number={adv.step}
            title={adv.title}
            text={adv.description}
            key={adv.id}
          />
        </Carousel.Slide>
      ))}
    </Carousel>
  );
};
