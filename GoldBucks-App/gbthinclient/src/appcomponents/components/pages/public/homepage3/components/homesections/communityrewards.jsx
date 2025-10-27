import React from "react";
import image1 from "../../images/coin1.jpeg";
import image2 from "../../images/goldenbudha.jpg";
import image3 from "../../images/risingarch.jpg";
import image4 from "../../images/goldcalculator.jpg";
import image5 from "../../images/gbcommunity.jpg";
import image6 from "../../images/vault.jpg";
import SectionHeader from "./sectionheader";
import { Card, Grid, Stack, Typography } from "@mui/material";

const CommunityRewardsSection = () => {


  
const rewardsData = [
  {
    imgsrc: image1,
    title: 'Join with just 10 USDT',
    desc: 'Join our community with as little as 10 USDT. Upgrade yourself as and when your team grows.',
  },
  {
    imgsrc: image2,
    title: 'Unlimited earnings',
    desc: 'Keep earning your commissions as your referrals keep upgrading. Your success starts with just one referral.',
  },
  {
    imgsrc: image3,
    title: '98% rewards distribution',
    desc: 'The Joining fees is distributed back to the community. 98% of the joining fees is given back to the community. Help the community grow and community pays you back.',
  },
  {
    imgsrc: image4,
    title: '30% Direct Mining Reward Bonus',
    desc: 'Earn 30% Bonus on each Direct Referral.Earn 30% Repeat Bonuses on every new Gold Slot purchase made by your referral',
  },
  {
    imgsrc: image5,
    title: '18% Level Mining Reward Bonus',
    desc: `Earn upto 18% on your team levels. Earn rewards upto 12 level of your team.`,
  },
  {
    imgsrc: image6,
    title: '50% Upgrade Mining Reward Bonus',
    desc: 'Earn 50% bonus on matching levels and upgrade. Receive this bonus irrespective of your direct referral.',
  },

];


  const headerTitle='Community Rewards'
  const subTitle='Join the community and grow. Refer other member and earn exciting rewards on your referrals!'
    return (
     <>
                <SectionHeader title={headerTitle} subtitle={subTitle} />
    
                <Grid container spacing={2}   mb={5}>

                {rewardsData.map((sliderData,index) => (

                  <Grid item xs={12} sm={6} md={4}>
                            <RewardsBox sliderData={sliderData}/>
                            </Grid>
                          

                  // </Stack>
                ))
                }
                                        
                </Grid>

    
     </>


    )
}

const RewardsBox = (props) => {

  const sliderData=props.sliderData;
  const imageSource=sliderData.imgsrc;
  const title=sliderData.title;
  const desc=sliderData.desc;

  return (
   <>

      <Stack  className='background-glossy' component={Card}	height="100%" p={3} direction="column" spacing={2} 
                      sx={{
                        overflow: 'visible',
                        transition: 'all 0.5s',
                        position: 'relative',
                        border: 2,
                        borderColor: 'primary.main',
                        '&:hover': {
                          transform: 'translateY(-10px)',
                        },
                      }}
                    >
                  
      <div className="u-border-3 u-border-palette-3-light-2 u-container-style u-gradient u-list-item u-radius u-repeater-item u-shape-round u-list-item-6">
      <Stack  p={3} direction="column" spacing={2} >
{/* 
          <h4>
            {title}
          </h4> */}
          <Typography variant="h3">
              {title}
          </Typography>
          <Typography >
              {desc}
          </Typography>

          <a href="#" className="u-active-palette-3-base u-align-left u-border-2 u-border-active-palette-3-base u-border-hover-palette-5-dark-3 u-border-palette-3-dark-1 u-btn u-button-style u-hover-palette-3-base u-none u-text-active-white u-text-body-color u-text-hover-white u-btn-6"
           data-animation-name="" data-animation-duration="0" data-animation-delay="0" data-animation-direction="">more</a>
        </Stack>

      </div>
    </Stack>

   </>


  )
}

export default CommunityRewardsSection
