"use client";
import { BulletPoint } from "@/components";
import { Carousel } from "@mantine/carousel";
import c from "./advantages.module.scss";

export const ValuesMobile = ({ values }: { values: Array<any> }) => {
  return (
    <Carousel
      slideSize="100%"
      withControls={false}
      withIndicators={true}
      style={{ height: "100%" }}
      classNames={c}
      height={"100%"}
      emblaOptions={{ loop: true, slidesToScroll: 1 }}
      styles={{
        container: {
          paddingBottom: "50px",
        },
      }}
    >
      {values.map((value, index) => (
        <Carousel.Slide key={index}>
          {/* <p>{JSON.stringify(value, null, " ")}</p> */}
          <BulletPoint key={index} {...value} number={index + 1} />
        </Carousel.Slide>
      ))}
    </Carousel>
  );
};
