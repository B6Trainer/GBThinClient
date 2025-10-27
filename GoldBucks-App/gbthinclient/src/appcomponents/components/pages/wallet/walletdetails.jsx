import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

import { Button, Grid, IconButton, InputAdornment, LinearProgress, TextField } from '@mui/material';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import SendIcon from '@mui/icons-material/Send';
import RefreshIcon from '@mui/icons-material/Refresh';
import TokenIcon from '@mui/icons-material/Token';
import ClearIcon from '@mui/icons-material/Clear';
import DoneIcon from '@mui/icons-material/Done';
import SyncIcon from '@mui/icons-material/Sync';

import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

import WalletAPI from '../../api/walletapi.jsx';

import { ERROR_TOAST, SUCCESS_TOAST } from '../../utils/constants.jsx';
import { SUCCESS_CODE } from '../../utils/errorcodes.jsx';
import ConfirmationPopup from '@/appcomponents/elements/confirmationpopup.jsx';
import WaitingOverlay from '@/utils/elements/WaitingOverlay.jsx';
import WalletSwapPopup from './walletswappopup.jsx';
import { URI_LOGIN, URI_WL_SWAP } from '../../api/URL.jsx';
import { copyToClipboard2 } from '../../utils/util.jsx';
import { maskWalletAddress } from '../../web3/web3util.jsx';
import WalletTransferPopup from './wallettransferpopup.jsx';
import GoldPopup from './goldpopup.jsx';


const compName='WalletDetails';
const WalletDetails = (props) => {

  const walletAddress=props.walletAddress;
  const displayToastMessage=props.displayToastMessage;
  const simplebalance=props?.simplebalance;

  return (
    <>
        {console.log(compName+': Rendering : ',walletAddress,simplebalance)}
        
		<BuildCardDetails walletAddress={walletAddress} 
				displayToastMessage={displayToastMessage}
				simplebalance={simplebalance}
						/>
        
    </>
  );
}


function BuildCardDetails(props) {

	const userInfo = useSelector(state => state.userReducer.userSD)
	const walletAddress=props?.walletAddress;
	const displayToastMessage=props.displayToastMessage;
	const simplebalance=props.simplebalance;

	const {getWalletDetail,transferGBUSD} = WalletAPI();

	const [loading, setLoading] = useState(false);
	const [transferAmount, setTransferAmount] = useState(0);
	
	const main=0;
	const bgColor='background.paper';
	const navigate = useNavigate();

	const [walletDetail, setWalletDetail] = useState();   
	const [tokenBalancesList, setTokenBalancesList] = useState();   
	
	const [transferOngoing, setTransferOngoing] = useState(false);   
	const [transferring, setTransferring] = useState(false);   
	const [toWalletAddress, setToWalletAddress] = useState();   
	
	const transferGBUSDToken = async (e) => {
		e.preventDefault(); 
		
		if(!walletAddress || walletAddress == null || walletAddress == ''){	
			displayToastMessage(ERROR_TOAST,"Wallet address cannot be empty ");
			return false;
		}

		if(!toWalletAddress || toWalletAddress == null || toWalletAddress == ''){	
			displayToastMessage(ERROR_TOAST,"To Wallet address cannot be empty ");
			return false;
		}

		if(!transferAmount || toWalletAddress <= 0){	
			displayToastMessage(ERROR_TOAST,"Transfer amount should be greater than zero ");
			return false;
		}

		openJCModal();
	}

	const [joinConfirmationModal, setJoinConfirmationModal] = useState(false); 
	
    const openJCModal = async () => {   
		             
        setJoinConfirmationModal(true);
    }

    const closeJCModal = async (response) => {           
        
        setJoinConfirmationModal(false);
        if(response === 'YES'){
            processTransferGBUSD()
        }
    }

	const [openSwapModal, setOpenSwapModal] = useState(false); 
	const [openTransferModal, setOpenTransferModal] = useState(false); 
	const [openGoldModal, setOpenGoldModal] = useState(false); 
	const [transferType, setTransferType] = useState(); 
	
    const openWalletTransfer = async (transferType) => {   
		setTransferType(transferType);
        setOpenTransferModal(true);
    }

	const openGoldTransfer = async (transferType) => {   
		setTransferType(transferType);
        setOpenGoldModal(true);
    }

	const openWalletSwap = async (transferType) => {   
		setTransferType(transferType);
        setOpenSwapModal(true);
    }

	const gotoMetamaskSwap = async () => {

		setTimeout(() => {
			navigate(URI_WL_SWAP);
		}, 100);

	}


    const closeWalletTransfer = async (response) => {           
		setTransferType(undefined);
        setOpenTransferModal(false);
		setOpenSwapModal(false);
		setOpenGoldModal(false);
        if(response === true){
			getWalletDetails(walletAddress);
        }
    }

	const handleFieldChange = (e) => {
		const { name, value } = e.target;    
		setTransferAmount(value)        
	  };

	  const handleWalletChange = (e) => {
		const { name, value } = e.target;    
		setToWalletAddress(value)        
	  };


	const cancelTransfer = (e) => {
		setTransferAmount(0);
		setToWalletAddress(undefined);   
		setTransferOngoing(false);     
	};

	const getWalletDetails = async (walletAddress) => {
    
		
		if(!walletAddress || walletAddress == null || walletAddress == ''){	
			displayToastMessage(ERROR_TOAST,"Wallet address cannot be empty ");
			return false;
		}
	
		setLoading(true);
		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			wallet_address: walletAddress
		};
	
		const responsedata = await getWalletDetail( requestBody);
		let result=false;
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			let walletRespObj=responsedata.respObject;
			let walletDetails=walletRespObj?.wallet_details;
			let tokenBalancesList=walletDetails?.token_balance_list;
			setWalletDetail(walletDetails);
			setTokenBalancesList(tokenBalancesList);
			displayToastMessage(SUCCESS_TOAST,"Balance refreshed! ");
			result= true;
		}else{
			console.error("Wallet update Request failed: " + responsedata.responseMessage);
			displayToastMessage(ERROR_TOAST,"Checking Balance failed: "+responsedata.responseMessage);
			result= false;
		}

		setLoading(false);
		
		return result;
	};

	const processTransferGBUSD = async () => {
    
		
		if(!walletAddress || walletAddress == null || walletAddress == ''){	
			displayToastMessage(ERROR_TOAST,"Wallet address cannot be empty ");
			return false;
		}

		if(!toWalletAddress || toWalletAddress == null || toWalletAddress == ''){	
			displayToastMessage(ERROR_TOAST,"To Wallet address cannot be empty ");
			return false;
		}

		if(!transferAmount || toWalletAddress <= 0){	
			displayToastMessage(ERROR_TOAST,"Transfer amount should be greater than zero ");
			return false;
		}
	
		setLoading(true);
		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			wallet_address: walletAddress,
			to_wallet_address:toWalletAddress,
			amount:transferAmount
		};
	
		const responsedata = await transferGBUSD( requestBody);
		let result=false;
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			let walletRespObj=responsedata.respObject;
			let txnHash=walletRespObj?.txn_hash;

			setTransferAmount(0);
			setToWalletAddress(undefined);   
			setTransferOngoing(false);   			
			getWalletDetails(walletAddress);
			displayToastMessage(SUCCESS_TOAST,"Transfer Success! with txn hash "+txnHash);
			result= true;
		}else{
			console.error("GBUSD Tranfer Request failed: " + responsedata.responseMessage);
			displayToastMessage(ERROR_TOAST,"GBUSD Tranfer Request failed: "+responsedata.responseMessage);
			result= false;
		}

		setLoading(false);
		
		return result;
	};



	return (
		<>
			{console.log(compName+': Rendering : ',walletDetail,tokenBalancesList)}
			<WaitingOverlay loading={loading}>
				<Stack 	height="100%" p={2} direction="column" spacing={2} bgcolor={bgColor}
						sx={{
							overflow: 'visible',
							transition: 'all 0.5s',
							position: 'relative',
							border: main ? 2 : 0,
							borderColor: main ? 'primary.main' : 'border',
							'&:hover': {
								transform: 'translateY(-10px)',
							},
						}}
					>
				        {loading &&  <LinearProgress color={'primary'} />}

					<>

					<Stack direction="row" spacing={4} >

						
						<IconButton size="small" title='Wallet Address' onClick={() => copyToClipboard2(walletAddress)}>
							<AccountBalanceWalletIcon fontSize='small' />					
							<Typography textAlign="center" variant="h5" paddingLeft={2} color={'text.primary'} component="h6">
							{maskWalletAddress(walletAddress)} 				
							</Typography>						
						</IconButton>

						<IconButton size="small" title='Refresh Balance' onClick={() => getWalletDetails(walletAddress)}>
							<RefreshIcon fontSize='small' color="info"/>					
							<Typography ml={1} textAlign="center" color='primary' variant="body2">
							{''}
							</Typography>
						</IconButton> 

					</Stack>



					{
						(walletDetail)?
						(
							<>
								<Stack direction="row" spacing={2}>


								</Stack>

								
                                {tokenBalancesList?.map((listItem,index) => (

									
									(listItem?.token_name == 'GBUSD' 
										|| listItem?.token_name == 'USDT'
										|| listItem?.token_name == 'BNB'
										|| listItem?.token_name == 'GBXAU'
									) 
										
									&&
									

									<Grid item xs={12} sm={12} md={12} key={index}>

										<Feature title={listItem?.token_name}  
													value={listItem?.balance} 
													copyContent={listItem?.token_address}
													icon={<TokenIcon sx={{color: 'yellow !important',}}/>}/>

									</Grid>

								))                                                                                  
								}


								{/* <Button variant="contained" size='large' onClick={() => gotoMetamaskSwap()}>
												Swap GB-USD
								</Button> */}

								{
									(!simplebalance)
									&&
									<>

										<Stack direction="row" alignItems="center" spacing={2} >												
																			
											<Stack direction="row" alignItems="center" spacing={2} justifyContent="space-between">
												<Button variant="contained" size='small' onClick={() => openWalletTransfer('TRANSFER')}>
													Transfer
												</Button>

												<Button variant="contained" size='small' onClick={() => openWalletSwap('SWAP')}>
													Swap GB-USD to USDT
												</Button>

												<Button variant="contained" size='small' onClick={() => openGoldTransfer('GOLD')}>
													Buy/Sell Gold
												</Button>
												

											</Stack>

										</Stack>

									</>
								}


							
							</>
						)
						:
						(
							<>

								<Stack direction="column" spacing={2} onClick={() => getWalletDetails(walletAddress)} >

									<Typography ml={1} textAlign="center" color={'text.primary'} variant="body1">
												{'Click here to view your balance'}
												</Typography>
								</Stack>	

							</>
						)
					}
					
						
					</>

				</Stack>
			</WaitingOverlay>

			{/* Confirmation modal */}
			{joinConfirmationModal && <ConfirmationPopup closePopup={closeJCModal} 
												message={`Please confirm to Transfer GB-USD !`}												
												desc={`Please note that the receiver will receive USDT`}
												/>}

			{/* Swap modal */}
			{openSwapModal && <WalletSwapPopup closePopup={closeWalletTransfer} 
									transferType={transferType}
									walletAddress={walletAddress}	
									displayToastMessage={displayToastMessage}											
									desc={`Please note that the receiver will receive USDT`}
									/>}

			{/* Tranfer modal */}
			{openTransferModal && <WalletTransferPopup closePopup={closeWalletTransfer} 
									transferType={transferType}
									walletAddress={walletAddress}	
									displayToastMessage={displayToastMessage}											
									desc={`Please note that the receiver will receive USDT`}
									/>}

												{/* Tranfer modal */}
			{openGoldModal && <GoldPopup closePopup={closeWalletTransfer} 
									transferType={transferType}
									walletAddress={walletAddress}	
									displayToastMessage={displayToastMessage}											
									desc={`Please note that the receiver will receive USDT`}
									/>}
		
		</>

	);
}



function Feature({ title,value,copyContent, icon, addSX, ...props }) {
	return (
		<Stack
			direction="row"
			spacing={2}
			alignItems="center"
			sx={{
				transition: 'transform .3s',
				'&:hover': {
					transform: 'translateX(10px)',
					'& .MuiTypography-root': {
						color: (theme) => theme.palette.secondary.dark,
					},
				},
				...addSX,
			}}
			{...props}
		>

      {icon}
      {/* {
        (icon)?{icon}:<CheckCircleOutlineIcon color="success" />
      } */}
			
			<Typography variant="subtitle1" >
				{title}
			</Typography>
      		<Typography variant="h4">
				{value}
			</Typography>


		</Stack>
	);
}




export default WalletDetails;
