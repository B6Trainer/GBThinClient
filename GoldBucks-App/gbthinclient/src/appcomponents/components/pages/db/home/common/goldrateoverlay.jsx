import { IconButton, Stack, Tooltip, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";

import GoldRateModal from "./goldratemodal";

import { telegramLink, whatsappLink } from "@/utils/helpers/socialmediahelper";
import GoldRateDisplay from "./goldratedisplay";

const GoldRateOverlay = () => {

    const [visible, setVisible] = useState(true);
    const [mouseOver, setMouseOver] = useState(false);
    const [openzoom, setOpenZoom] = useState(false);

    // Toggle visibility in a loop with a fixed interval (e.g., 5 seconds)
    useEffect(() => {
        const interval = setInterval(() => {
            if(!mouseOver){
                setVisible((prevVisible) => !prevVisible);
            }            
        }, 10000); // Adjust the interval time as needed (in milliseconds)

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
                    className="gold-rate-icon"
                    onClick={() => setOpenZoom(!openzoom)} // Show overlay when mouse hovers
                    onMouseOver={() => setMouseOver(true)} 
                    //onMouseOut={() => setVisible(false)}                    
                >
                    <Stack direction={'column'} alignItems={'center'} justifyContent={'center'} >
                    <i className="bi bi-coin" ></i>
                    <Typography align={'center'} sx={{ fontSize: '18px' }}> 
                        {`Gold Rate`}    
                    </Typography>                    
                    </Stack>
                    
                </div>


            </div>


            {/* Zoom Invite modal */}
			{
                openzoom && 
                <GoldRateModal 	closefunction={closeModal}>
                    <GoldRateDisplay/>                    

                </GoldRateModal>
            
            }

        </>


    );
};

export default GoldRateOverlay;
