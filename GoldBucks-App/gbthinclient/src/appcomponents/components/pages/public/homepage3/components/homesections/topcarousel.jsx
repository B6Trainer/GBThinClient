import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./carousel.css"
import { Box, Card, Typography } from "@mui/material";
import { AspectRatio } from "@mui/icons-material";

import slider1 from '@assets/images/slider-1.jpg'
import slider2 from '@assets/images/slider-2.jpg'
import slider3 from '@assets/images/slider-3.jpg'


const slidercontent = [
	{
		imgSrc: slider1,
		title: 'Gold & Tech Fusion',
		desc: 'Gold Bucks is providing solutions to Gold market and Gold lovers',
	},
  {
		imgSrc: slider2,
		title: 'Grow your assets',
		desc: 'Leverage the power of digital gold to increase your assets portfolio',
	},
  {
		imgSrc: slider3,
		title: 'Join Gold Bucks Community',
		desc: 'Join our community and reap the best in class rewards for community growth',
	},

];


const TopCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  };

  return (
    <>
   
    
      <div className="carousel-container">
        <Slider {...settings}>


        {slidercontent.map((sliderData) => (
              <SliderBox sliderData={sliderData}/>
              ))
        }


        </Slider>
      </div>

    </>
  );
};




function SliderBox(props){

  const sliderData=props.sliderData;
  const imageSource=sliderData.imgSrc;
  const title=sliderData.title;
  const desc=sliderData.desc;

  return(
    <>
        <div className="carousel-item">
          <img
            src={imageSource}
            alt="Slide "
            className="carousel-image"
          />
          <div className="carousel-text">
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        </div>
    </>
  );
}




const data = [
  {
    src: 'https://images.unsplash.com/photo-1502657877623-f66bf489d236',
    title: 'Night view',
    description: '4.21M views',
  },
  {
    src: 'https://images.unsplash.com/photo-1527549993586-dff825b37782',
    title: 'Lake view',
    description: '4.74M views',
  },
  {
    src: 'https://images.unsplash.com/photo-1532614338840-ab30cf10ed36',
    title: 'Mountain view',
    description: '3.98M views',
  },
];

function CarouselRatio() {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 1,
        py: 1,
        overflow: 'auto',
        width: 343,
        scrollSnapType: 'x mandatory',
        '& > *': {
          scrollSnapAlign: 'center',
        },
        '::-webkit-scrollbar': { display: 'none' },
      }}
    >
      {data.map((item) => (
        <Card orientation="horizontal" size="sm" key={item.title} variant="outlined">
          <AspectRatio ratio="1" sx={{ minWidth: 60 }}>
            <img
              srcSet={`${item.src}?h=120&fit=crop&auto=format&dpr=2 2x`}
              src={`${item.src}?h=120&fit=crop&auto=format`}
              alt={item.title}
            />
          </AspectRatio>
          <Box sx={{ whiteSpace: 'nowrap', mx: 1 }}>
            <Typography level="title-md">{item.title}</Typography>
            <Typography level="body-sm">{item.description}</Typography>
          </Box>
        </Card>
      ))}
    </Box>
  );
}

export default TopCarousel;
