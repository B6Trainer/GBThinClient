import React from "react";
import Gallery from "./Gallery";

const GBEvents = () => {
  const images = [
    {
      id: 1,
      url: "https://via.placeholder.com/200x150?text=Event+1",
      title: "Event 1",
      description: "This is the description for Event 1.",
    },
    {
      id: 2,
      url: "https://via.placeholder.com/200x150?text=Event+2",
      title: "Event 2",
      description: "This is the description for Event 2.",
    },
    {
      id: 3,
      url: "https://via.placeholder.com/200x150?text=Event+3",
      title: "Event 3",
      description: "This is the description for Event 3.",
    },
  ];

  return (
    <div>
      <Gallery images={images} />
    </div>
  );
};

export default GBEvents;
