import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import DiamondIcon from '@mui/icons-material/Diamond';

// const marqueeItems = [
//     { key: "Key1", value: "Value1" },
//     { key: "Key2", value: "Value2" },
//     { key: "Key3", value: "Value3" },
//     { key: "Key4", value: "Value4" },
//   ];

const Marquee = (props) => {

  const items=props.marqueeItems;
  return (
    <Box
      sx={{
        position: "sticky",
        bottom: 0,
        width: "100%",
        backgroundColor: "black",
        color: "white",
        overflow: "hidden",
        whiteSpace: "nowrap",
        zIndex: 1000,
      }}
    >
      <Box
        sx={{
          display: "inline-block",
          animation: "marquee 10s linear infinite",
        }}
      >
        {items.map((item, index) => (
          <Box
            key={index}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              marginRight: "20px",
            }}
          >
            <DiamondIcon style={{ margin: "0 8px", color: "white" }} />
            <Typography variant="subtitle1" sx={{ fontWeight: "bold",color: "white" }}>
              {item.key}
            </Typography>
            <Typography variant="subtitle2" sx={{ color: "white" }}>{item.value}</Typography>
          </Box>
        ))}
      </Box>

      {/* Adding keyframes for marquee effect */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
        `}
      </style>
    </Box>
  );
};


export default Marquee;
