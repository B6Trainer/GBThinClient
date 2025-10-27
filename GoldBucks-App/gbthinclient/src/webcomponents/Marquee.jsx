import React from "react";
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import {  Icon, IconButton,  Stack,  Typography } from '@mui/material';
import TelegramIcon from '@mui/icons-material/Telegram';
import MailIcon from '@mui/icons-material/Mail';
import TwitterIcon from '@mui/icons-material/Twitter';
import DiamondIcon from '@mui/icons-material/Diamond';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

import Box from "@mui/material/Box";
import { telegramLink, twitterLink, whatsappLink } from "@/utils/helpers/socialmediahelper";



const fontcolor='#9c7844'

const compName='Marquee: '
const Marquee = () => {

    
const matrixStats=useSelector(state => state.appdataReducer.matrixStatsSD);

const [userstats, setUserstats] = useState({ });


const handleTelegramClick = (e) => {
    e.preventDefault();
    window.open(telegramLink, '_blank')
    
};

const handleTwiterClick = (e) => {
    e.preventDefault();
    window.open(twitterLink, '_blank')
    
};
const handleWhatsappClick = (e) => {
    e.preventDefault();
    window.open(whatsappLink, '_blank')
    
};


const fetchData = async () => {
  const planuserstats=matrixStats?.user_stats;
  setUserstats(planuserstats);
}

useEffect(() => {    
  
  console.log(compName+": Use effect[matrixStats] initialising");    
  fetchData();

}, [matrixStats]);



  return (
    <Box
      sx={{
        position: "sticky",
        bottom: 0,
        width: "100%",        
        backgroundColor: "rgba(0, 0, 0, 0.2)", // 50% transparent background
        // backgroundColor: "transparent", // 50% transparent background
        color: fontcolor,
        overflow: "hidden",
        whiteSpace: "nowrap",
        zIndex: 1000,
        height: "45px", // Set the desired height here
        display: "flex", // Ensures content is vertically centered
        alignItems: "center", // Vertically centers text
        borderTopLeftRadius: "20px",  // Curved top-left corner
        borderTopRightRadius: "20px", // Curved top-right corner
      }}
    >
      <Box
        sx={{
          display: "inline-block",
          animation: "marquee 30s linear infinite",
          "&:hover": {
            animationPlayState: "paused", // Pause animation on hover
          },
        }}
      >
        {/* {items.map((item, index) => (
          <Box
            key={index}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              marginRight: "20px",
            }}
          >
            <DiamondIcon style={{ margin: "0 8px", color: "gold" }} />
            <Typography variant="subtitle1" sx={{ fontWeight: "bold",color: "gold" }}>
              {`${item.key} - ${item.value}`}
            </Typography>

          </Box>
        ))} */}

        {/* <BulletPoint title={`Total Members: `} value={userstats?.total_count}/> */}
        {/* <BulletPoint title={`Last 24hrs Joiners: `} value={userstats?.last_24hrs_count}/> */}
        {/* <BulletPoint title={`Monthly Joiners: `} value={userstats?.current_month_count}/> */}
        <BulletPoint title={` `} value={'Connect with us'}/>

                  {/* <div className="bullet">{`Total Members: ${userstats?.total_count}`}</div>
          <span className="bullet">{`Last 24hrs Joiners: ${userstats?.last_24hrs_count}`}</span>
          <span className="bullet">{`Monthly Joiners: ${userstats?.current_month_count}`}</span>
          <span className="bullet">{`Monthly Increase: ${userstats?.monthly_increase}`}</span>  */}

        <DiamondIcon style={{ margin: "0 8px", color: fontcolor }} />
        <Social title={`Telegram`} count={'/goldbucksgroup'} clickFunction={handleTelegramClick}  displayicon={TelegramIcon}/>
        <DiamondIcon style={{ margin: "0 8px", color: fontcolor }} />
        <Social title={`Whataspp`} count={'/MyGoldBucks'} clickFunction={handleWhatsappClick}  displayicon={WhatsAppIcon}/>
        <DiamondIcon style={{ margin: "0 8px", color: fontcolor }} />
                <Social title={`Twitter/X`} count={'/MyGoldBucks'} clickFunction={handleTwiterClick}  displayicon={TwitterIcon}/>
        <DiamondIcon style={{ margin: "0 8px", color: fontcolor }} />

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

const BulletPoint = (props) => {

  
    return (
     <>

        <Box
     
            sx={{
              display: "inline-flex",
              alignItems: "center",
              marginRight: "20px",
            }}
          >
            
            <Stack direction={'row'} spacing={1}>
                <DiamondIcon style={{ margin: "0 8px", color: fontcolor }} />
                <Typography variant="subtitle1" sx={{ fontWeight: "bold",color: fontcolor }}>
                {`${props.title} `}
                </Typography>  
                <Typography variant="subtitle1" sx={{ fontWeight: "bold",color: "gold" }}>
                {`${props.value}`}
                </Typography>  
            </Stack>

          </Box>

  
     </>
  
  
    )
  }

const Social = (props) => {

    const title=props.title;
    const content=props.count;
    const clickFunction=props.clickFunction;
    const DisplayIcon= props.displayicon;
  
    return (
     <>
          <Box                
                sx={{
                display: "inline-flex",
                alignItems: "center",
                marginRight: "20px",
                }}
            >
            <IconButton size="small" onClick={clickFunction} style={{color: fontcolor }}>
                <DisplayIcon style={{ color: "gold" }}/>	{content} 
            </IconButton>					
            </Box>
     </>
  
  
    )
  }


export default Marquee;
