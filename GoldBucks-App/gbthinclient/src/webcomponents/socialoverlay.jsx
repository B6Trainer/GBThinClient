import { IconButton, Stack, Tooltip, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";

import AirplayIcon from '@mui/icons-material/Airplay';
import HomePageOverlay from "./homepagemodal";
import ZoomInvite from "./zoominvite";
import { telegramLink, whatsappLink } from "@/utils/helpers/socialmediahelper";

const SocialOverlay = () => {

    const [visible, setVisible] = useState(true);
    const [mouseOver, setMouseOver] = useState(false);
    const [openzoom, setOpenZoom] = useState(false);

    // Toggle visibility in a loop with a fixed interval (e.g., 5 seconds)
    useEffect(() => {
        const interval = setInterval(() => {
            if(!mouseOver){
                setVisible((prevVisible) => !prevVisible);
            }            
        }, 5000); // Adjust the interval time as needed (in milliseconds)

        return () => clearInterval(interval); // Cleanup on component unmount
    }, []);

    const closeModal = () => {          
        
        setOpenZoom(false);
        
    }
    
    const openSocialLink = (link) => {        
        window.open(link, '_blank');        
    };

    return (

        <>        
            <div className={`social-overlay ${visible ? "visible" : "hidden"}`}>
                <div
                    className="social-zoom-icon"
                    onClick={() => setOpenZoom(!openzoom)} // Show overlay when mouse hovers
                    onMouseOver={() => setMouseOver(true)} 
                    //onMouseOut={() => setVisible(false)}                    
                >
                    <Stack direction={'column'} alignItems={'center'} justifyContent={'center'} >
                    <i className="bi bi-person-video3" ></i>
                    <Typography align={'center'}> {`Zoom Meeting`}    </Typography>                    
                    </Stack>
                    
                </div>

                <div
                    className="social-icon"
                    onClick={() => openSocialLink(whatsappLink)} 
                    onMouseOver={() => setVisible(true)} 
                    onMouseOut={() => setVisible(false)}
                >
                    <i className="bi bi-whatsapp " style={{ fontSize: "30px" }}></i>

                </div>

                <div
                    className="social-icon"
                    onClick={() => openSocialLink(telegramLink)} 
                    onMouseOver={() => setVisible(true)} 
                    onMouseOut={() => setVisible(false)}
                >
                    <i className="bi bi-telegram " style={{ fontSize: "30px" }}></i>

                </div>

            </div>


            {/* Zoom Invite modal */}
			{
                openzoom && 
                <HomePageOverlay 	closefunction={closeModal}>
                    <ZoomInvite/>
                </HomePageOverlay>

            
            }

        </>
        // <div className="social-overlay">
            
        //     <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon instagram">
        //         <i className="bi bi-person-video3">Zoom</i>
        //     </a>
        //     <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon facebook">
                
        //         <i className="bi bi-facebook"></i>
        //     </a>
        //     <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon twitter">
        //         <i className="bi bi-twitter"></i>
        //     </a>
        //     <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon linkedin">
        //         <i className="bi bi-linkedin"></i>
        //     </a>
        //     <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon instagram">
        //         <i className="bi bi-instagram"></i>
        //     </a>
        // </div>



    );
};

export default SocialOverlay;
