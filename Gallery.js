import React from "react";
import ImageCard from "./ImageCard";
import "./Gallery.css";

const Gallery = () => {
  const pub = process.env.PUBLIC_URL;
  const images = [
    { url: `${pub}/Beach.jpg`,           title: "Beach Sunset",     description: "A beautiful sunset glowing over the beach." },
    { url: `${pub}/Coral.jpg`,           title: "Coral Reef",       description: "Colorful corals teeming with life beneath the ocean." },
    { url: `${pub}/FarLand.jpg`,         title: "Far Land",         description: "A distant landscape full of wonder and mystery." },
    { url: `${pub}/Milky Way.jpg`,       title: "Milky Way",        description: "The galaxy stretching beautifully across the night sky." },
    { url: `${pub}/Northen Lights.jpg`,  title: "Northern Lights",  description: "Aurora borealis dancing in vivid colors." },
    { url: `${pub}/River.jpg`,           title: "River Flow",       description: "A calm river winding peacefully through the valley." },
    { url: `${pub}/Snowy Biome.jpg`,     title: "Snowy Biome",      description: "A winter wonderland blanketed in pure white snow." },
    { url: `${pub}/Valley.jpg`,          title: "Valley View",      description: "A breathtaking view of a lush green valley." },
    { url: `${pub}/WindMill.jpg`,        title: "Windmill",         description: "Tall windmills standing gracefully in the breeze." }
  ];

  return (
    <div className="gallery">
      {images.map((img, index) => (
        <ImageCard key={index} image={img} />
      ))}
    </div>
  );
};

export default Gallery;
