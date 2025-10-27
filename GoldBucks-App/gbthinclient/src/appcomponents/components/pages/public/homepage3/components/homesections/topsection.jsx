import React, { useEffect, useState } from 'react'
import "../../nicepage.css"
//import "../../index.css"
import { URI_HOME, URI_LOGIN, URI_PB_DASHBOARD } from '@/appcomponents/components/api/URL'
import { useNavigate } from "react-router-dom"


import image1 from "../../images/photo-1640575277674-8f0adfca9248.jpeg"
import { Button, Stack } from '@mui/material'
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import LoginIcon from '@mui/icons-material/Login';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';

const Topsection = () => {

    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);		

    const handleSubmit = async (e,uri) => {
          e.preventDefault();
          
          setIsLoading(true);
          setTimeout(() => {
              navigate(uri);
        setIsLoading(false);
          }, 1000);
    
    };




    return (
     <>

        <section className="u-clearfix u-container-align-center u-section-1" id="sec-cf6f">
        {/* <div className="u-expanded-width u-gradient u-shape u-shape-rectangle u-shape-1">

        </div>
        <div className="u-align-center u-container-style u-group u-shape-rectangle u-group-1">
            <div className="u-container-layout u-container-layout-1">
            <h2 className="infinite u-align-center u-text u-text-palette-3-base u-text-1" data-animation-name="pulse" data-animation-duration="1000" data-animation-delay="500" data-animation-direction="">Your Own Gold Mine</h2>
            <p className="u-align-center u-text u-text-palette-3-dark-2 u-text-2" data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="500" data-animation-direction="">We are Digital Gold enablers, we leverage blockchain to offer innovative solutions to Gold Market.&nbsp;</p>




             </div>
        </div> */}
        <img className="u-image u-image-round u-radius u-image-1" src={image1} alt="" data-image-width="1080" 
                data-image-height="1623" data-animation-name="customAnimationIn" data-animation-duration="1500" 
                data-animation-delay="500"/>

   
            <h2 className="infinite u-align-center u-text u-text-palette-3-base u-text-1" data-animation-name="pulse" data-animation-duration="1000" data-animation-delay="500" data-animation-direction="">Your Own Gold Mine</h2>
            <p className="u-align-center u-text u-text-palette-3-dark-2 u-text-2" data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="500" data-animation-direction="">We are Digital Gold enablers, we leverage blockchain to offer innovative solutions to Gold Market.&nbsp;</p>

   
        </section>
    
     </>


    )
}

const iconsection = () => {





    return (
     <>
            <span className="u-icon u-icon-1">
                <svg  className="u-svg-content"  viewBox="0 0 58 58"  x="0"  y="0"  style={{ width: '1em', height: '1em' }}>

                <circle style={{ width: '1em', height: '1em', fill: 'currentColor' }} cx="29" cy="29" r="29"></circle><g>
                <polygon style={{ width: '1em', height: '1em', fill: '#FFFFFF' }} points="44,29 22,44 22,29.273 22,14 	"></polygon>
                <path style={{ width: '1em', height: '1em', fill: '#FFFFFF' }} d="M22,45c-0.16,0-0.321-0.038-0.467-0.116C21.205,44.711,21,44.371,21,44V14
                        c0-0.371,0.205-0.711,0.533-0.884c0.328-0.174,0.724-0.15,1.031,0.058l22,15C44.836,28.36,45,28.669,45,29s-0.164,0.64-0.437,0.826
                        l-22,15C22.394,44.941,22.197,45,22,45z M23,15.893v26.215L42.225,29L23,15.893z">

                </path>
                </g>
                </svg>
            </span>
    
     </>


    )
}

export default Topsection
