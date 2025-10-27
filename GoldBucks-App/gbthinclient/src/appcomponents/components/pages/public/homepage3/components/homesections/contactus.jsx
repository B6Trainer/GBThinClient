import React, { useEffect, useState } from 'react'
import "../../nicepage.css"
//import "../../index.css"

import SectionHeader from './sectionheader';
import { Card, Grid, Icon, IconButton, Stack, Typography } from '@mui/material';
import TelegramIcon from '@mui/icons-material/Telegram';
import MailIcon from '@mui/icons-material/Mail';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const ContactUsSection = () => {


    const supportMailid=`support@mygoldbucks.com`;
    const telegramLink='https://t.me/goldbucksgroup';
    const twitterLink='https://x.com/MyGoldBucks';
    const fbLink='https://www.facebook.com/goldbuckspage';
    const instaLink='https://www.instagram.com/mygoldbucks';
    const linkedInLink='https://www.linkedin.com/company/goldbucks'

    const handleTelegramClick = (e) => {
        e.preventDefault();
        window.open(telegramLink, '_blank')
        
    };

    const handleFBClick = (e) => {
        e.preventDefault();
        window.open(fbLink, '_blank')
        
    };

    const handleLInClick = (e) => {
        e.preventDefault();
        window.open(linkedInLink, '_blank')
        
    };

    const handleInstaClick = (e) => {
        e.preventDefault();
        window.open(instaLink, '_blank')
        
    };

    const handleTwiterClick = (e) => {
        e.preventDefault();
        window.open(twitterLink, '_blank')
        
    };

    const handleEmailClick = (e) => {
        e.preventDefault();
        window.location.href = `mailto:${supportMailid}`;
        
    };

    const headerTitle='Contact Us'
    const subTitle=`Reach us to know more`

    return (
            <>
                <SectionHeader title={headerTitle} subtitle={subTitle} />

                <Grid container spacing={2}   mb={5}>
                    <Grid item xs={12} sm={12} md={4}>
                            <Stats title={`Email`} content={supportMailid} clickFunction={handleEmailClick} displayicon={MailIcon}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={4}>
                            <Stats title={`Telegram`} content={'@goldbucksgroup'} clickFunction={handleTelegramClick}  displayicon={TelegramIcon}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={4}>
                            <Stats title={`Twitter / X`} content={'@MyGoldBucks'} clickFunction={handleTwiterClick}  displayicon={TwitterIcon}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={4}>
                            <Stats title={`FaceBook`} content={'@GoldBucksPage'} clickFunction={handleFBClick}  displayicon={FacebookIcon}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={4}>
                            <Stats title={`Instagram`} content={'@MyGoldBucks'} clickFunction={handleInstaClick}  displayicon={InstagramIcon}/>
                    </Grid>
                    <Grid item xs={12} sm={12} md={4}>
                            <Stats title={`LinkedIn`} content={'@GoldBucks'} clickFunction={handleLInClick}  displayicon={LinkedInIcon}/>
                    </Grid>
                </Grid>
            
            </>
    )
}

const Stats = (props) => {

    const title=props.title;
    const content=props.content;
    const clickFunction=props.clickFunction;
    const DisplayIcon= props.displayicon;
  
    return (
     <>
        <div onClick={clickFunction}>

            <Stack  className='background-glossy' component={Card} p={1} direction="column" spacing={1} 
                            sx={{                                
                            alignContent:'center',
                            overflow: 'visible',
                            transition: 'all 0.5s',
                            position: 'relative',
                            border: 1,
                            borderColor: 'primary.main',
                            '&:hover': {
                                transform: 'translateY(-10px)',
                            },
                            }}
                        >

                    <IconButton size="small" title={title}>
                        <IconButton size="small"  color="text.primary">
                            <DisplayIcon fontSize='small'/>					
                        </IconButton>					
						<Typography textAlign="center" variant="h5" color={'text.primary'} component="h6">
						    {content} 				
						</Typography>						
					</IconButton>  
    
    
            </Stack>

        </div>
  
  
     </>
  
  
    )
}
  

export default ContactUsSection
