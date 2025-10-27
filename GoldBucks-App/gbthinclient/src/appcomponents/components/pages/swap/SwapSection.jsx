import Grid from '@mui/material/Grid';
import {useSelector} from 'react-redux';
import React, {useState, useEffect} from 'react';

import SwapPanelSection from './SwapPannelSection';
import SwapWalletConnect from './swapwalletconnect';

const compName='SwapSection';
function SwapSection() {

	const walletInfo = useSelector(state => state.userReducer.walletInfoSD);

	const [validConnection, setValidConnection] = useState(false);

	const validateConnection = async () => {       

		
		if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
		  //displayToastMessage(ERROR_TOAST,'Please connect your wallet');
		  setValidConnection(false)
		  console.error(`${compName}: User wallet address is not connected: ` + walletInfo?.walletAddress);
		  return;
		}else{
			if(!walletInfo?.validChain) {
				console.error(`${compName}: User wallet address is connected with incorrect chain : ` , walletInfo?.walletAddress);
				setValidConnection(false);
			}else{
				setValidConnection(true);
			}
		  	console.info(`${compName}: User wallet conneeted : ` + walletInfo?.walletAddress);
		}
	  
	
		
	}

	useEffect(() => {    
		console.log(compName+": Use effect[validConnection] initialising");      
		
	}, [validConnection]);

	useEffect(() => {    
		console.log(compName+": Use effect[walletInfo] initialising");      
		validateConnection();    
	}, [walletInfo]);

	return (
		<>
			<section>
				<Grid container spacing={3}>
					
					{
						(validConnection)&&
						<>

						<Grid item xs={12} sm={12} md={12}>
								<SwapPanelSection/>
						</Grid>
						
						</>


							
						

					}
					<>
								<Grid item xs={12} sm={12} md={12}>
								<SwapWalletConnect />
							</Grid>
							</>




					
					{/* <Grid item xs={12} sm={12} md={6}>
						<Grid container spacing={3}>
							<Grid item xs={12} sm={12} md={12}>
								<SwapPanelSection/>
							</Grid>
						</Grid>
					</Grid> */}

				</Grid>
			</section>



				
		</>

	);
}



export default SwapSection;
