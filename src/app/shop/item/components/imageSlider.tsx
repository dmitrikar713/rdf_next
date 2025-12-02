import { Carousel, CarouselSlide } from "@mantine/carousel";
import c from "./imageSlider.module.scss";
import sl from "./mobileSlider.module.scss";
import Image from "next/image";
import { useState } from "react";
import Down from "@/assets/icons/gallery-down.svg";
import Up from "@/assets/icons/gallery-up.svg";
import { useAppSelector } from "@/providers";
import { useSearchParams } from "next/navigation";
import { FetchedItem } from "../productSlice";

export const ImageSlider = () => {
  const { item } = useAppSelector((state) => state.product);
  const {
    variant: {
      title,
      description,
      price,
      quantity,
      is_active,
      is_popular,
      order,
      main_image,
      images,
    },
    attributes,
  } = item as FetchedItem;
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={c.wrapper}>
      <Carousel
        className={c.desktopTablet}
        w={96}
        type="container"
        slideGap={{ base: "12px" }}
        slideSize={96}
        emblaOptions={{ loop: false, align: "start" }}
        orientation="vertical"
        withIndicators={false}
        classNames={c}
        nextControlIcon={<Image src={Down} alt="next" />}
        previousControlIcon={<Image src={Up} alt="prev" />}
      >
        {images
          .map((imgItem) => imgItem.url)
          .map((item, index) => (
            <CarouselSlide key={index}>
              <div style={{ cursor: "pointer", objectFit: "contain" }}>
                <img
                  src={item}
                  alt="Image"
                  height={96}
                  width={96}
                  style={{
                    objectFit: "contain",
                  }}
                  onClick={() => setActiveIndex(index)}
                />
              </div>
            </CarouselSlide>
          ))}
      </Carousel>
      <div className={c.imgContainer}>
        <img src={images[activeIndex].url} alt="product_img" />
      </div>

      <Carousel
        className={sl.mob}
        classNames={sl}
        slideSize="100%"
        withControls={false}
        withIndicators={true}
        emblaOptions={{ loop: true, slidesToScroll: 1 }}
      >
        {images
          .map((imgItem) => imgItem.url)
          .map((item, index) => (
            <Carousel.Slide key={index}>
              <div className={sl.imgContainer}>
                <img
                  className={sl.img}
                  src={item}
                  alt="Image"
                  onClick={() => setActiveIndex(index)}
                />
              </div>
            </Carousel.Slide>
          ))}
      </Carousel>
    </div>
  );
};
