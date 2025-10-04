import React, { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ProductWithPrice } from "../types/product";
import ProductCard from "./ProductCard";
import CustomProgressBar from "./CustomProgressBar";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface ProductCarouselProps {
  products: ReadonlyArray<ProductWithPrice>;
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ products }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [totalSlides, setTotalSlides] = useState(products.length);
  const swiperRef = useRef<SwiperType | null>(null);

  const containerStyle: React.CSSProperties = {
    position: "relative",
    paddingLeft: "0.5rem",
    paddingRight: "0.5rem",
    paddingTop: "2rem",
    paddingBottom: "2rem",
  };

  const slideStyle: React.CSSProperties = {
    paddingBottom: "0px",
  };

  const slideContentStyle: React.CSSProperties = {
    paddingLeft: "",
    paddingRight: "",
  };

  const navButtonStyle: React.CSSProperties = {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: "40px",
    height: "40px",
    backgroundColor: "transparent",
    borderRadius: "50%",
    zIndex: 10,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "none",
    outline: "none",
    padding: "0",
  };
  const [deviceType, setDeviceType] = useState("desktop");

  useEffect(() => {
    const checkDeviceType = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setDeviceType("mobile");
      } else if (width < 1024) {
        setDeviceType("tablet");
      } else {
        setDeviceType("desktop");
      }
    };

    checkDeviceType();

    window.addEventListener("resize", checkDeviceType);

    return () => window.removeEventListener("resize", checkDeviceType);
  }, []);

  const getButtonPosition = () => {
    switch (deviceType) {
      case "mobile":
        return "5px";
      case "tablet":
        return "10px";
      default:
        return "-20px";
    }
  };

  const prevButtonStyle: React.CSSProperties = {
    ...navButtonStyle,
    left: getButtonPosition(),
  };

  const nextButtonStyle: React.CSSProperties = {
    ...navButtonStyle,
    right: getButtonPosition(),
  };

  const goPrev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  const goNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  return (
    <div style={containerStyle}>
      <button
        style={prevButtonStyle}
        onClick={goPrev}
        aria-label="Previous slide"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 18L9 12L15 6"
            stroke="#000000"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <Swiper
        modules={[Navigation, A11y]}
        spaceBetween={32}
        slidesPerView={1}
        speed={800}
        touchEventsTarget="container"
        touchRatio={1}
        threshold={5}
        grabCursor={true}
        resistance={true}
        resistanceRatio={0.85}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.activeIndex);
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          setTotalSlides(swiper.slides.length);
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 32,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
          1280: {
            slidesPerView: 4,
            spaceBetween: 40,
          },
        }}
        className="product-carousel"
      >
        {products.map((product) => (
          <SwiperSlide key={product.name} style={slideStyle}>
            <div style={slideContentStyle}>
              <ProductCard product={product} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <button style={nextButtonStyle} onClick={goNext} aria-label="Next slide">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 18L15 12L9 6"
            stroke="#000000"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <CustomProgressBar activeIndex={activeIndex} totalSlides={totalSlides} />
    </div>
  );
};

export default ProductCarousel;
