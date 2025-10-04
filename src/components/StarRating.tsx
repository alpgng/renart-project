import React from "react";

interface StarRatingProps {
  rating: number;
  className?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, className }) => {
  const exactRating = rating;

  const starStyle = (position: number): React.CSSProperties => {
    const starFill = Math.max(0, Math.min(1, exactRating - position + 1));
    const percent = starFill * 100;

    return {
      display: "inline-block",
      width: "16px",
      height: "16px",
      fontSize: "16px",
      position: "relative",
      color: "#D1D5DB",
      background: `linear-gradient(to right, #FACC15 ${percent}%, #D1D5DB ${percent}%)`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      margin: "0 2px",
    };
  };

  const containerStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
  };

  const starsContainerStyle: React.CSSProperties = {
    display: "flex",
  };

  const ratingTextStyle: React.CSSProperties = {
    fontSize: "14px",
    fontWeight: 500,
    color: "#4B5563",
    marginTop: "4px",
  };

  return (
    <div style={containerStyle} className={className || ""}>
      <div style={starsContainerStyle}>
        {[1, 2, 3, 4, 5].map((position) => (
          <div key={position} style={starStyle(position)}>
            ★
          </div>
        ))}
      </div>
      <p style={ratingTextStyle}>{exactRating.toFixed(1)}/5</p>
    </div>
  );
};

export default StarRating;
