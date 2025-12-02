"use client";
import { Carousel as CarouselBase } from "@mantine/carousel";
import { CarouselItem } from "./carouselItem";
import { useState, useEffect } from "react";
import Image from "next/image";
import left from "@/assets/icons/arrowCarousel1.svg";
import right from "@/assets/icons/arrowCarousel2.svg";
import crs from "./carousel.module.scss";

export const Carousel = ({ list }: { list: Array<any> }) => {
  const [screenSize, setScreenSize] = useState({
    width: window?.innerWidth,
    height: window?.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setScreenSize({
        width: window?.innerWidth,
        height: window?.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const getDeviceType = () => {
    if (screenSize.width < 640) return 2;
    if (screenSize.width < 1024) return 3;
    return 4;
  };
  const getSlideSize = () => {
    if (screenSize.width < 640) return "50%";
    if (screenSize.width < 1024) return "33.3333%";
    return "25%";
  };
  return (
    <CarouselBase
      slideSize={getSlideSize()}
      slideGap={"1px"}
      classNames={crs}
      style={{
        backgroundColor: "#2F2F2F26",
        border: "1px solid #2F2F2F26",
        width: "100%",
      }}
      emblaOptions={{
        loop: true,
        align: "start",
        slidesToScroll: getDeviceType(),
      }}
      previousControlIcon={<Image src={left} alt="arrowLeft" />}
      nextControlIcon={<Image src={right} alt="arrowRight" />}
    >
      {list.map(({ id, title, price, image }: any) => (
        <CarouselBase.Slide key={id}>
          <CarouselItem
            key={id}
            id={id}
            title={title}
            price={price}
            imgUrl={image}
            isDiscount={false}
            isNew={false}
          />
        </CarouselBase.Slide>
      ))}
    </CarouselBase>
  );
};
