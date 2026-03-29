import React from "react";
import "./ImageCard.css";

const ImageCard = ({ image }) => {
  return (
    <div className="image-card">
      <img src={image.url} alt={image.title} className="image" />
      <h3>{image.title}</h3>
      <p>{image.description}</p>
    </div>
  );
};

export default ImageCard;
