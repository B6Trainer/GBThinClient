import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const Gallery = ({ images }) => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleImageClick = (image) => {
    setSelectedEvent(image);
  };

  return (
    <Box sx={{ padding: 3 }}>
      {/* Gallery Section */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          justifyContent: "center",
        }}
      >
        {images.map((image) => (
          <Box
            key={image.id}
            sx={{
              borderRadius: "8px",
              overflow: "hidden",
              cursor: "pointer",
              boxShadow: selectedEvent?.id === image.id ? "0 0 10px rgba(0, 0, 0, 0.5)" : "none",
              transition: "transform 0.3s",
              "&:hover": {
                transform: "scale(1.05)",
              },
            }}
            onClick={() => handleImageClick(image)}
          >
            <img
              src={image.url}
              alt={image.title}
              style={{
                width: "200px",
                height: "150px",
                objectFit: "cover",
              }}
            />
          </Box>
        ))}
      </Box>

      {/* Event Description Section */}
      {selectedEvent && (
        <Box
          sx={{
            marginTop: 4,
            padding: 3,
            borderRadius: "8px",
            backgroundColor: "#f5f5f5",
            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <Typography variant="h6" sx={{ marginBottom: 1 }}>
            {selectedEvent.title}
          </Typography>
          <Typography variant="body1">{selectedEvent.description}</Typography>
        </Box>
      )}
    </Box>
  );
};

export default Gallery;
