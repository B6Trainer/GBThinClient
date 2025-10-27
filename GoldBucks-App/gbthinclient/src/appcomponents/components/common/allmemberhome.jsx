import { useEffect, useState } from 'react';
import { useLocation, Navigate, Outlet,Link as RouterLink, useNavigate } from "react-router-dom";
import {useSelector} from 'react-redux'
import {URI_UNAUTHORIZED,URI_LOGIN, URI_DASHBOARD_HOME, URI_DASHBOARD_ECOSYSTEM, URI_AFFILIATOR_HOME, URI_MEMBER_HOME, URI_SFP_HOME, URI_MFP_HOME} from '../api/URL.jsx'
import { CONFIG_ROLES } from '@/appcomponents/components/common/config';
import LoadingOverlay from "@/utils/elements/LoadingOverlay.jsx";
import WaitingOverlay from "@/utils/elements/WaitingOverlay.jsx";
import { Card, Grid, Stack, Typography } from "@mui/material";

const compName='AllMemberHome';
const AllMemberHome = () => {

   const location = useLocation();
   const navigate = useNavigate();
   const userInfo = useSelector(state => state.userReducer.userSD);   

   const gotoLink = async (uri) => {
 
         setTimeout(() => {
             navigate(uri);
         }, 100);
 
    }

    const redirect = async () => {    
        
        var roles =localStorage.getItem('roles');//Need to work on to remove fetching from local storage
    
        var rolesArray =(userInfo?.roles)?userInfo.roles:((roles!=null)?roles.split(','):null);
    
        if (rolesArray !=null) {

            if (rolesArray.some(role => role === CONFIG_ROLES.ROLE_AFFILIATOR)) {
                gotoLink(URI_AFFILIATOR_HOME);
            } 
            else if (rolesArray.some(role => role === CONFIG_ROLES.ROLE_MFP)) {                
                gotoLink(URI_MFP_HOME); 
            }
            else if (rolesArray.some(role => role === CONFIG_ROLES.ROLE_SFP)) {                
                gotoLink(URI_SFP_HOME); 
            }
            else if (rolesArray.some(role => role === CONFIG_ROLES.ROLE_BASIC_MEMBER)) {                
                gotoLink(URI_MEMBER_HOME); 
            }
             else {
                gotoLink(URI_UNAUTHORIZED); 
            }

        }else{
            gotoLink(URI_UNAUTHORIZED); 
        }

    
    }

    useEffect(() => {        
        console.log(compName+": Use effect[] initialising..");
        redirect(); 
    }, []);

    return (       
       <>
			<WaitingOverlay loading={true}>
            <Stack  className='background-glossy' component={Card}	height="100%" p={1} direction="column" spacing={1} 
                                                        sx={{
                                                            overflow: 'visible',
                                                            transition: 'all 0.5s',
                                                            position: 'relative',
                                                            border:  2 ,
                                                            marginBottom: 2,
                                                            borderColor: 'primary.main' ,
                                                            '&:hover': {
                                                                transform: 'translateY(-10px)',
                                                            },

                                                        }}
                                                    >

                    <Grid container spacing={1} mb={5}>
                        <Grid spacing={2} item xs={12} sm={6} md={12}>
                            <Stack direction="column" alignItems="center" spacing={2}>
                            <Stack direction="column" alignItems="center" >
                                    <Typography  variant='h3'>
                                        Welcome to Gold Bucks!
                                    </Typography>
                                    <Typography  variant='h5'>
                                        Your home page is loading....
                                    </Typography>

                            </Stack>
                        
                            </Stack>
                        </Grid>
                    </Grid>                               

            </Stack>
            </WaitingOverlay>
        </>
    );
}

export default AllMemberHome;
