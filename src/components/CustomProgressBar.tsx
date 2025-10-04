import React, { useState, useEffect } from "react";

interface CustomProgressBarProps {
  activeIndex: number;
  totalSlides: number;
}

type DeviceType = "mobile" | "tablet" | "desktop";

const CustomProgressBar: React.FC<CustomProgressBarProps> = ({
  activeIndex,
  totalSlides,
}) => {
  const [deviceType, setDeviceType] = useState<DeviceType>("desktop");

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

  const barWidth = 20;

  const maxPosition = 100 - barWidth;

  let divisor: number;
  switch (deviceType) {
    case "mobile":
      divisor = totalSlides - 1;
      break;
    case "tablet":
      divisor = totalSlides - 2;
      break;
    default:
      divisor = totalSlides - 4;
      break;
  }

  const safeDivisor = Math.max(1, divisor);

  const position = activeIndex * (maxPosition / safeDivisor);

  const containerStyle: React.CSSProperties = {
    position: "relative",
    width: "100%",
    height: "10px",
    backgroundColor: "#CCCCCC",
    borderRadius: "5px",
    marginTop: "0px",
    overflow: "hidden",
  };

  const barStyle: React.CSSProperties = {
    position: "absolute",
    left: `${position}%`,
    top: 0,
    height: "100%",
    width: `${barWidth}%`,
    backgroundColor: "#8A8A8A",
    borderRadius: "8px",
    transition: "left 0.3s ease",
  };

  return (
    <div style={containerStyle}>
      <div style={barStyle}></div>
    </div>
  );
};

export default CustomProgressBar;
