import React, { useEffect, useState ,useContext} from 'react';
import {useDispatch,useSelector} from 'react-redux';

// import { maskWalletAddress } from './web3util';
// import { copyToClipboard2 } from '../utils/util';


import getDefaultChartsColors from '@helpers/getDefaultChartsColors';

import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Alert, IconButton } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import AddLinkIcon from '@mui/icons-material/AddLink';
import BlinkingElement from '@/utils/elements/BlinkingElement';

import { Web3Context } from '../../web3/web3provider';
import { copyToClipboard2 } from '../../utils/util';
import { maskWalletAddress } from '../../web3/web3util';

const compName='SwapWalletConnect';
const SwapWalletConnect = () => {

   
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  
  const imManagerAddress=matrixPlanInfo?.imManagerAddress;

  const { fetchWeb3Data ,validateChain,addTokenToMetaMask} = useContext(Web3Context);

  const fetchData = async () => {       

    fetchWeb3Data();

    if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
      //displayToastMessage(ERROR_TOAST,'Please connect your wallet');
      console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
      return;
    }else{
      console.info(`${compName}: User wallet conneeted : ` + walletInfo?.walletAddress);
    }
  

    
  }

  const reload = async (e) => {              

    fetchData();

  }

  const switchNetwork = async () => {              

    validateChain();

  }

  const addIMUSDToMetaMask = async () => {              

    addTokenToMetaMask(imManagerAddress);

  }



  useEffect(() => {    
    console.log(compName+": Use effect[walletInfo?.walletAddress] initialising");          
  }, [walletInfo?.walletAddress]);

  useEffect(() => {    
    console.log(compName+": Use effect[walletInfo] initialising");          
  }, [walletInfo]);

  return (
    <>



      <Stack spacing={1} direction="column" className='background-glossy'
				height="100%" width={{ xs: '100%', md: '100%',}} pb={{xs: 30, md: 0,}}>


                 <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Typography variant="h4" >
                          Wallet Connection                                 
                      </Typography>
{/* 
                      <IconButton color="primary" aria-label="reload" size="small" title='Refresh'
                          onClick={(e) => reload()}>
                        <RefreshIcon fontSize="inherit" />
                      </IconButton> */}

                      <Button variant="contained" onClick={reload} startIcon={<RefreshIcon />}>
                          Refresh Connection
                      </Button>
                  </Stack >


                  {(walletInfo?.walletConnected) 
                        ?
                        (
                          <>

                                <Stack direction="row" alignItems="center" justifyContent="space-between">
                                    <Typography variant="h4" 
                                      onClick={() => copyToClipboard2(walletInfo?.walletAddress)}>
                                      Wallet Address : {maskWalletAddress(walletInfo?.walletAddress)}
                                    </Typography>         
                                </Stack >

                              {
                                  (walletInfo?.validChain) 
                                  ?
                                  (
                                    <>

                                        <Typography variant="subtitle1" color="text.secondary">
                                              Chain Id : {walletInfo?.chainId}
                                        </Typography>
                                        <Typography variant="subtitle1" color="text.secondary">
                                              Chain Name : {walletInfo?.chainName}
                                        </Typography>
      

                                        <Alert severity="info">	{/* ["error","info","success","warning"]*/}
                                            <Typography variant="body2" color="text.secondary" pb={2}>
                                                You are successfully connected to WEB 3.0 . Please cross check if you are connected to right chain.
                                            </Typography>    
                                        </Alert> 

                                        {/* <Button variant="contained" onClick={(e)=>addIMUSDToMetaMask()} startIcon={<AddLinkIcon />}>
                                              Add IM-USD in MetaMask
                                        </Button> */}
                              
                                    </>
                                  )
                                    :
                                    (
                                      <>
                                        
                                          <Alert severity="error">		
                                            
                                            
                                            <Typography variant="h6">Wallet is not connected to valid chain</Typography>
                                            <Typography variant="subtitle1" color="text.secondary">
                                                Invalid Chain Id : {walletInfo?.chainId}
                                            </Typography>
                                            <Typography variant="subtitle1" color="text.secondary">
                                                Invalid Chain Name : {walletInfo?.chainName}
                                            </Typography>
                                          </Alert> 

                                          <Alert severity="info">		
                                                    {/* ["error","info","success","warning"]*/}
                                            <Typography variant="h6">Please switch to the correct Chain: {walletInfo?.validChainId}</Typography>         
                                          </Alert> 

                                          <BlinkingElement>
                                          <Button variant="contained" onClick={(e)=>switchNetwork()} startIcon={<AddLinkIcon />}>
                                              Switch to valid network
                                          </Button>
                                          </BlinkingElement>



                                      </>
                                    )


                              } 
                    

                         </>
                      )
                        :
                        (
                              <>


                                <Alert severity="info">		
                                          {/* ["error","info","success","warning"]*/}
                                  <Typography variant="h6">Wallet is not connected</Typography>
                                  <Typography variant="body2" color="text.secondary">
                                      Please connect your wallet, to use all the features.
                                  </Typography>
                                </Alert> 
                              
                          
                        
                          </>
                        )


                  }

        <Typography variant="body2" color="text.secondary">
              Click the below button to Connect with / Disconnect from Wallets.
        </Typography>
        
        <Button variant="contained" size="medium" endIcon={<ChevronRightIcon />}
					sx={{
						width: 'fit-content',
						textTransform: 'uppercase',
					}}
				>
          


					<w3m-core-button id="web3-login-button"></w3m-core-button>
				</Button>

      </Stack>




    </>
  );
}


function SectionContainer({ children, background }) {
	return (
		<Card
			sx={{
				position: 'relative',
				height: '100%',
			}}
		>
			<Box position="absolute" top="0" bottom="0" left="0" right="0">
				{background}
			</Box>
			{children}
		</Card>
	);
}

const bitcoinGraphConfig = {
	options: {
		colors: getDefaultChartsColors(3),
		chart: {
			toolbar: {
				show: false,
			},
			sparkline: {
				enabled: true,
			},
			parentHeightOffset: 0,
		},
		stroke: {
			width: 2,
		},
		markers: {
			size: 5,
		},
		grid: {
			show: false,
		},
		xaxis: {
			show: false,
		},
		tooltip: {
			enabled: false,
		},
		yaxis: {
			show: false,
		},
	},
	series: [
		{
			name: 'series-1',
			data: [1, 3, 2, 3, 2, 4, 5, 7],
		},
		{
			name: 'series-2',
			data: [1, 2, 1, 2, 1, 2, 3, 4],
		},
	],
};




export default SwapWalletConnect;
