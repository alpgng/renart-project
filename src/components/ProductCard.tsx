import React, { useState } from "react";
import Image from "next/image";
import { ProductWithPrice, ColorOption } from "../types/product";

interface ProductCardProps {
  product: ProductWithPrice;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [selectedColor, setSelectedColor] = useState<ColorOption>("yellow");

  const handleColorChange = (color: ColorOption) => {
    setSelectedColor(color);
  };

  const colorCodes: Record<ColorOption, string> = {
    yellow: "#E6CA97",
    white: "#D9D9D9",
    rose: "#E1A4A9",
  };

  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    padding: "16px",
  };

  const imageContainerStyle: React.CSSProperties = {
    position: "relative",
    aspectRatio: "1/1",
    backgroundColor: "#F9FAFB",
    borderRadius: "8px",
    overflow: "hidden",
    padding: "16px",
  };

  const imageStyle: React.CSSProperties = {
    objectFit: "contain",
  };

  const infoContainerStyle: React.CSSProperties = {
    paddingTop: "12px",
    paddingLeft: "4px",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  };

  const titleStyle: React.CSSProperties = {
    fontFamily: "Nunito, sans-serif",
    fontWeight: 500,
    fontSize: "15px",
    color: "#111827",
    marginLeft: "0px",
  };

  const priceStyle: React.CSSProperties = {
    fontFamily: "Nunito, sans-serif",
    fontWeight: 400,
    fontSize: "15px",
    color: "#111827",
    marginLeft: "0px",
  };

  const colorOptionsStyle: React.CSSProperties = {
    display: "flex",
    gap: "8px",
    marginTop: "4px",
    paddingLeft: "0px",
  };

  const colorButtonStyle: React.CSSProperties = {
    width: "24px",
    height: "24px",
    borderRadius: "9999px",
  };

  const colorLabelStyle: React.CSSProperties = {
    fontSize: "12px",
    fontWeight: 500,
    color: "#000000",
    marginTop: "2px",
    paddingLeft: "0px",
  };

  const ratingContainerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    marginTop: "4px",
    paddingLeft: "0px",
  };

  const ratingTextStyle: React.CSSProperties = {
    marginLeft: "0px",
    fontSize: "12px",
    fontWeight: 500,
  };

  const starContainerStyle: React.CSSProperties = {
    display: "flex",
  };

  const starStyle = (isFilled: boolean): React.CSSProperties => ({
    width: "16px",
    height: "16px",
    color: isFilled ? "#FACC15" : "#D1D5DB",
  });

  return (
    <div style={containerStyle}>
      <div style={imageContainerStyle}>
        <Image
          src={product.images[selectedColor]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          style={imageStyle}
          priority
        />
      </div>

      <div style={infoContainerStyle}>
        <h3 style={titleStyle}>{product.name}</h3>

        <p style={priceStyle}>${product.price.toFixed(2)} USD</p>

        <div style={colorOptionsStyle}>
          <button
            style={{
              ...colorButtonStyle,
              backgroundColor: colorCodes.yellow,
              ...(selectedColor === "yellow"
                ? { outline: "1px solid #9CA3AF" }
                : {}),
            }}
            onClick={() => handleColorChange("yellow")}
            aria-label="Yellow Gold"
          />
          <button
            style={{
              ...colorButtonStyle,
              backgroundColor: colorCodes.white,
              ...(selectedColor === "white"
                ? { outline: "1px solid #9CA3AF" }
                : {}),
            }}
            onClick={() => handleColorChange("white")}
            aria-label="White Gold"
          />
          <button
            style={{
              ...colorButtonStyle,
              backgroundColor: colorCodes.rose,
              ...(selectedColor === "rose"
                ? { outline: "1px solid #9CA3AF" }
                : {}),
            }}
            onClick={() => handleColorChange("rose")}
            aria-label="Rose Gold"
          />
        </div>

        <p style={colorLabelStyle}>
          {selectedColor === "yellow"
            ? "Yellow Gold"
            : selectedColor === "white"
            ? "White Gold"
            : "Rose Gold"}
        </p>

        <div style={ratingContainerStyle}>
          <div style={starContainerStyle}>
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                style={starStyle(i < Math.floor(product.ratingScore))}
              >
                <path
                  fillRule="evenodd"
                  d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                  clipRule="evenodd"
                />
              </svg>
            ))}
          </div>
          <span style={ratingTextStyle}>{product.ratingScore}/5</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
