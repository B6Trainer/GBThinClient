import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import dollar from "../assets/images/dollar.svg"
import Gimg from "../assets/images/G-img.svg"
//import Gimg from "../assets/images/logogb.png"
import yellowshadow from "../assets/images/yellowshadow.svg"
import mobileyshadow from "../assets/images/mobileshadow.svg"
import { LazyLoadImage } from 'react-lazy-load-image-component'
import Ecosystem from "./common/Ecosystem";
import Tokenomic from "./common/Tokenomic";
import Followus from "./common/Followus";
import Insights from "./common/Insights";
import { Button, CircularProgress, Stack } from "@mui/material";
import LoginIcon from '@mui/icons-material/Login';
import HandshakeIcon from '@mui/icons-material/Handshake';
import { URI_LOGIN } from "@/appcomponents/components/api/URL";

const Homepage = () => {

    const navigate = useNavigate();
    const [isLoading, setIsLoading] = React.useState(false);		

    const handleSubmit = async (e) => {
          e.preventDefault();
          
          setIsLoading(true);
          setTimeout(() => {
              navigate(URI_LOGIN);
        setIsLoading(false);
          }, 1000);
    
    };

    return (
        <div className="landing-page">
            <div className='homepage'>
                <section className='home-content'>
                    <LazyLoadImage src={yellowshadow} alt='shadow' className='y-shadow ' />
                    <LazyLoadImage src={Gimg} alt='dollar' className='dollar-img' />
                    <div className='t-absolute'>
                        <p className='p-text-1'>TRUST IN Gold</p>
                        <h1 className='h-text-1'>YOUR OWN GOLD MINE</h1>
                        {/* <div className='home-btn'>
                            <button className='btn-join'>Login</button>
                            <button className='btn-join'>Join</button>
                        </div> */}
                        <Stack direction="row" alignItems="center" spacing={2}>
                            <Button
                                className='btn-join'
                                type="submit" variant="outline"
                                disabled={isLoading} onClick={(e) => handleSubmit(e)}
                                endIcon={
                                    isLoading ? (
                                        <CircularProgress
                                            color="secondary"
                                            size={25}
                                            sx={{
                                                my: 'auto',
                                            }}
                                        />
                                    ) : (
                                        <>
                                            <LoginIcon/>
                                        </>
                                    )
                                }
                                fullWidth
                                color="primary"
                            >
                                    Login
                            </Button>

                            <Button
                                className='btn-join'
                                type="submit" variant="outline"
                                disabled={isLoading} onClick={(e) => handleSubmit(e)}
                                endIcon={
                                    isLoading ? (
                                        <CircularProgress
                                            color="secondary"
                                            size={25}
                                            sx={{
                                                my: 'auto',
                                            }}
                                        />
                                    ) : (
                                        <>
                                            <HandshakeIcon />
                                        </>
                                    )
                                }
                                fullWidth
                                color="primary"
                            >
                                    Join
                            </Button>

                        </Stack>



                    </div>
                </section>
            </div>
            <Ecosystem />
            <Tokenomic />
            <Followus />
            {/* <Insights/> */}

        </div>

    )
}

export default Homepage
