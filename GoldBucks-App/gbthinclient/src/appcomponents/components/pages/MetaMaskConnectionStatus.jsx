import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux';
import Alert from '@mui/material/Alert';
import { AlertTitle, Button, Stack } from '@mui/material';

import ChevronRightIcon from '@mui/icons-material/ChevronRight';



const compName='MetaMaskConnectionStatus';
const MetaMaskConnectionStatus = () => {

    const walletInfo = useSelector(state => state.userReducer.walletInfoSD)


    useEffect(() => {
        console.log(`${compName}: UseEffect[] initialising ...`);

    }, []);



    useEffect(() => {    
        console.log(compName+" Use effect[walletInfo] initialising ",walletInfo);     

      }, [walletInfo]);


  
  return (
    <>

		{console.log(`${compName}: Rendering .... `)}
		

        { 
            (!walletInfo?.walletAddress) &&


                <>  

                    <Stack spacing={2} p={1} 
                            sx={{
                            position: 'relative',
                            top: '20px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            zIndex: 3,
                            width: 'fit-content',
                            maxWidth: '90%', // Optional: To handle smaller screens
                            }}
                            
                            >

                        <Alert severity="warning">{/* ["error","info","success","warning"]*/}
                                <AlertTitle>Wallet is not connected</AlertTitle>
                                Please connect your wallet with Metamask.
                        </Alert>  
                                
                                
                        <Button variant="contained" size="small" 
                                endIcon={<ChevronRightIcon />}
                                >
                                    <w3m-core-button id="web3-login-button"></w3m-core-button>
                        </Button>

                    </Stack>

                </>

          }


    </>
  );
};







export default MetaMaskConnectionStatus;
