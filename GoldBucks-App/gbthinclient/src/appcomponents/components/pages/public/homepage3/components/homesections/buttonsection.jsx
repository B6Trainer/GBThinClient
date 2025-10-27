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
import AppUtil from '@/utils/helpers/apputils'

const ButtonSection = () => {

    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);		
    const { getJoiningLink} = AppUtil();   

    const JOINING_LINK=getJoiningLink();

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
     		<Stack my={1}
				direction={{ xs: 'column', sm: 'row' }}
				spacing={1}
				alignItems="center"
				justifyContent="space-between"
                paddingLeft={'30px'}
                paddingRight={'30px'}
			>

                <Button size={'large'} variant="contained" onClick={(e) => handleSubmit(e,URI_PB_DASHBOARD)} startIcon={<DashboardIcon />}>
                                        Public Dashboard
                </Button> 
                
                <Stack direction={{ xs: 'row', sm: 'row' }} spacing={1} alignItems="center" justifyContent="space-between">

                    
                    <Button size={'large'} variant="contained" onClick={(e) => handleSubmit(e,URI_LOGIN)} startIcon={<LoginIcon />}>
                                            Login
                    </Button> 
                    
                    <Button size={'large'} variant="contained" onClick={() => window.open(JOINING_LINK, '_blank')} startIcon={<PeopleIcon />}>
                                            Join
                    </Button> 

                </Stack>



            </Stack>
    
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

export default ButtonSection
