import React from 'react';
import './MarqueeBottom.css'; // Import the CSS
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import {  Icon, IconButton,  Typography } from '@mui/material';
import TelegramIcon from '@mui/icons-material/Telegram';
import MailIcon from '@mui/icons-material/Mail';
import TwitterIcon from '@mui/icons-material/Twitter';

const compName='MarqueeBottom: '
const MarqueeBottom = () => {


  const matrixStats=useSelector(state => state.appdataReducer.matrixStatsSD);

  const [userstats, setUserstats] = useState({ });

  const fetchData = async () => {
    const planuserstats=matrixStats?.user_stats;
    setUserstats(planuserstats);
  }

  useEffect(() => {    
    
    console.log(compName+": Use effect[matrixStats] initialising");    
    fetchData();

  }, [matrixStats]);

  

  const bulletPoints = [
    'Registration Open',
    'Join with just 10 USDT',
    'Multiple community rewards',
    'Spontanuos rewards distribution',
    'Multi node creation',
    'Decentralised Wallet System'
  ];


  const telegramLink='https://t.me/goldbucksgroup';
  const twitterLink='https://x.com/MyGoldBucks';

  const handleTelegramClick = (e) => {
      e.preventDefault();
      window.open(telegramLink, '_blank')
      
  };

  const handleTwiterClick = (e) => {
      e.preventDefault();
      window.open(twitterLink, '_blank')
      
  };


  return (
    <div className="marquee-container">
      <div className="marquee">

          <div className="bullet">{`Total Members: ${userstats?.total_count}`}</div>
          {/* <span className="bullet">{`Last 24hrs Joiners: ${userstats?.last_24hrs_count}`}</span> */}
          <span className="bullet">{`Monthly Joiners: ${userstats?.current_month_count}`}</span>
          <span className="bullet">{`Monthly Increase: ${userstats?.monthly_increase}`}</span> 
          
          {bulletPoints.map((point, index) => (
          <span key={index} className="bullet">
             {point}
          </span>
        ))}
        
        <span className="bullet"><Social title={`Telegram`} count={'/goldbucksgroup'} clickFunction={handleTelegramClick}  displayicon={TelegramIcon}/></span>
        <span className="bullet"><Social title={`Twitter / X`} count={'/MyGoldBucks'} clickFunction={handleTwiterClick}  displayicon={TwitterIcon}/></span>


      </div>
    </div>
  );
};

const Social = (props) => {

  const title=props.title;
  const content=props.count;
  const clickFunction=props.clickFunction;
  const DisplayIcon= props.displayicon;

  return (
   <>
      {/* <div onClick={clickFunction}> */}


          <IconButton size="small" onClick={clickFunction} >
              <DisplayIcon/>	{content} 
              {/* <Typography textAlign="center"  >
              {content} 				
            </Typography>							 */}
          </IconButton>					
          {/* <Typography textAlign="center" variant="h5" color={'text.primary'} component="h6">
              {content} 				
          </Typography>						 */}
  

  

      {/* </div> */}


   </>


  )
}

export default MarqueeBottom;
