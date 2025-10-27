import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { copyToClipboard2 } from '@appcomponents/utils/util';
import { maskWalletAddress } from '@appcomponents/web3/web3util';

import { Box, IconButton, InputAdornment, TextField } from '@mui/material';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import BadgeTwoToneIcon from '@mui/icons-material/BadgeTwoTone';
import ClearIcon from '@mui/icons-material/Clear';
import DoneIcon from '@mui/icons-material/Done';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';


import WalletAPI from '../../api/walletapi.jsx';
import ToastDisplay from '../../common/toastdisplay';
import { ERROR_TOAST, SUCCESS_TOAST } from '../../utils/constants';
import { SUCCESS_CODE } from '../../utils/errorcodes';
import WalletDetails from './walletdetails.jsx';
import WalletTxnModal from './wallettxnmodal';
import ConfirmationPopup from '@/appcomponents/elements/confirmationpopup.jsx';
import WalletQRCodeGenerator from './walletqrcode.jsx';
import { FRANCHISEE_WALLET, IMPORTED_WALLET, MEMBER_WALLET } from './walletconfig.jsx';


const compName='WalletCard';
const WalletCard = (props) => {

  const userInfo = useSelector(state => state.userReducer.userSD);
  const selWalletItem=props?.walletDetail;

  const walletDetailAvailable=(selWalletItem?.wallet_address)?true:false

  const {updateWallet,updatePrimaryWallet} = WalletAPI();

  const [toggleMessage, setToggleMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [variant, setVariant] = useState('');

 
  const displayToastMessage = (variant, message) => {

	if(variant == null){
		setToastMessage('');
		setVariant(null);
	}else{
		setVariant(variant);
		setToastMessage(message);
	}
    setToggleMessage(!toggleMessage);

  };

  const [formData, setFormData] = useState(selWalletItem);
  const saveFormData = ( name, value) => {
    console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };

  useEffect(() => {    
	console.log(compName+" Use effect[formData] initialising ",formData);     
   
  }, [formData]);

  useEffect(() => {    
	console.log(compName+" Use effect[selNodeItem] initialising ",selWalletItem);     
	setFormData(selWalletItem);
  }, [selWalletItem]);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;    
    saveFormData(name,value)        
  };



  const updateName = async () => {
    
	if(!formData.name || formData?.name == null || formData.name == ''){	
		displayToastMessage(ERROR_TOAST,"Please enter a valid Wallet Name ");
		return false;
	}

	const requestBody = {
		email: userInfo?.email,
		user_email:userInfo?.email,                                                
		wallet: formData,		
		update_type:'NU'
	};
      
    return await sendUpdate( requestBody);      

  };

  
//   const changePrimaryWallet = async (walletAddress) => {
    
// 	if(!walletAddress || walletAddress == null || walletAddress == ''){	
// 		displayToastMessage(ERROR_TOAST,"Wallet address cannot be empty ");
// 		return false;
// 	}

// 	const requestBody = {
// 		email: userInfo?.email,
// 		user_email:userInfo?.email,                                                
// 		wallet_address: walletAddress
// 	};

// 	const responsedata = await updatePrimaryWallet( requestBody);
  
// 	if( responsedata.responseCode === SUCCESS_CODE){          
// 		console.log(compName+": Request succesful.",responsedata);  
// 		displayToastMessage(SUCCESS_TOAST,"Success! "+responsedata.responseMessage);
// 		return true;
// 	}else{
// 		console.error("Wallet update Request failed: " + responsedata.responseMessage);
// 		displayToastMessage(ERROR_TOAST,"Failed to update the Wallet "+responsedata.responseMessage);
// 		return false;
// 	}
    

//   };

  
  const sendUpdate = async (requestBody) => {

	const responsedata = await updateWallet( requestBody);
  
	if( responsedata.responseCode === SUCCESS_CODE){          
		console.log(compName+": Request succesful.",responsedata);  
		displayToastMessage(SUCCESS_TOAST,"Success! "+responsedata.responseMessage);
		return true;
	}else{
		console.error("Wallet update Request failed: " + responsedata.responseMessage);
		displayToastMessage(ERROR_TOAST,"Failed to update the Wallet "+responsedata.responseMessage);
		return false;
	}

  };


  const [openTxnModal, setOpenTxnModal] = useState(false);    
  const [selectedItem, setSelectedItem] = useState(null);


  const closePopup = async (isModalUpdated) => {      
      setOpenTxnModal(false);
      setSelectedItem(null);
      setActivateModal(false); 
      props?.closeFunction(isModalUpdated)     
  }

  const [activateModal, setActivateModal] = useState(false);    

  const openActivateModal = async () => {               
    setActivateModal(true);
  }



  return (
    <>
        {console.log(compName+': Rendering : ',formData)}
        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
		
		{
			(walletDetailAvailable)?
			(
				<>
						<BuildCard selCardItem={formData} 
						openActivateModal={openActivateModal}
						//changePrimaryWallet={changePrimaryWallet}
						handleFieldChange={handleFieldChange}
						updateNodeName={updateName}		
						displayToastMessage={displayToastMessage}				
						/>
				
				</>
			)
			:
			(
				<>
					<Typography variant="caption">Wallet is loading...</Typography>
				</>
			)

		}

			

		{/* Open TXN Modal */}
		{openTxnModal && <WalletTxnModal closeFunction={closePopup}                                       
											selWalletItem={selWalletItem}                                          
										/>}

        
    </>
  );
}


function BuildCard(props) {
		
	const displayToastMessage=props?.displayToastMessage;
	const cardItem=props?.selCardItem;
	const walletType=cardItem?.wallet_type;
	const allowPrivateKeySend=(walletType == MEMBER_WALLET 
								|| walletType == IMPORTED_WALLET 
									|| walletType == FRANCHISEE_WALLET);

	const isActive=(cardItem?.status == 'A')?true:false;
	const main=0;
	
	const bgColor=(isActive)?'background.paper':'border';



	  const [showQRcode, setShowQRcode] = useState(false); 
	  
  
	  const openQRCodeModal = async (e) => {   
		  e.preventDefault();     
		  setShowQRcode(true);
	  }
  
	  const closeQRCodeModal = async () => {           		  
		setShowQRcode(false);

	  }



	return (

		<>
			
		
		<Stack className='background-glossy' component={Card}	height="100%" p={3} direction="column" spacing={2} bgcolor={bgColor}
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

			<Stack direction="row" alignItems="center" justifyContent="space-between">

				<WalletName cardItem={cardItem} displayToastMessage={displayToastMessage}/>

				<IconButton size="small" title='Show wallet QR code' onClick={(e) => openQRCodeModal(e)}>
					<QrCodeScannerIcon fontSize='small' color="info"/>
				</IconButton>  

			</Stack>
    
      
	   		<Divider variant="middle" />		    
			<WalletDetails walletAddress={cardItem.wallet_address} simplebalance={!allowPrivateKeySend}
							displayToastMessage={displayToastMessage}/>				
				
			<Divider variant="middle" />
			
			{isActive ? (
							<>
							
							<WalletFooter cardItem={cardItem} displayToastMessage={displayToastMessage}/>


							</>
						) : (
							<>
								<Button variant="contained" color='success' size='small' onClick={props.openActivateModal}>
									Activate Wallet
								</Button>
								<Typography variant="caption">Please activate the wallet to perform transactions</Typography>
							</>
							
						)}
		</Stack>




		{/* Confirmation modal */}
		{showQRcode && <WalletQRCodeGenerator closePopup={closeQRCodeModal} 
												walletAddress={cardItem?.wallet_address}	
												/>}


		</>
	);
}

function WalletName(props) {

	const userInfo = useSelector(state => state.userReducer.userSD)
	const cardItem=props.cardItem;
	const [editedName, setEditedName] = useState(cardItem?.wallet_name);  
	const [formData, setFormData] = useState(cardItem);
	const saveFormData = ( name, value) => {
	  console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
	  setFormData((prevSelItem) => ({
	  ...prevSelItem,[name]: value,
	  })); 
	};

	const displayToastMessage=props.displayToastMessage;
	
	const {updateWallet} = WalletAPI();

	const handleFieldChange = (e) => {
		const {name, value } = e.target;    
		setEditedName(value)        
	};
	const [editName, setEditName] = useState(false);   
	const [nickNameError, setNickNameError] = useState('');

	const saveName = async () => {

		if(formData.wallet_name===editedName){
			setEditName(false);
			return;
		}

		if(handleNickNameChange()){
			var updateSuccess=updateName();
			if(editName !== updateSuccess){
				setEditName(false);
			}
		}
			
	}

	const handleNickNameChange = () => {
		const value  = editedName; 
	
		// Regular expression to allow only alphabets and positive numbers
		const regex = /^[a-zA-Z0-9]*$/;
	
		// If the value matches the regex and is at least 3 characters long, update the inputValue
		if (regex.test(value)) {
		  if (value.length >= 3 || value.length === 0) {			
			setNickNameError('');  // Clear any previous error message
			return true
		  } else {
			setNickNameError('Nickname must be at least 3 characters long.');
		  }
		} else {
		  setNickNameError('Only alphabets and positive numbers are allowed.');
		}
		return false;
	  };

	const updateName = async () => {
		
		if(!editedName || editedName== null || editedName == ''){	
			displayToastMessage(ERROR_TOAST,"Please enter a valid name ");
			return false;
		}

		formData.wallet_name=editedName;

		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			wallet: formData,		
			update_type:'NU'
		};
		
		return await sendUpdate( requestBody);      

	};

	  const sendUpdate = async (requestBody) => {

		const responsedata = await updateWallet( requestBody);
	  
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			displayToastMessage(SUCCESS_TOAST,"Success! "+responsedata.responseMessage);
			return true;
		}else{
			console.error("Request failed: " + responsedata.responseMessage);
			displayToastMessage(ERROR_TOAST,"Failed to update "+responsedata.responseMessage);
			return false;
		}
	
	  };



	return (
		<>
			<Stack direction="row" alignItems="center" justifyContent="space-between">
						{
							(editName)?
							(<>

									<TextField  label="Wallet Name" size='small' onChange={handleFieldChange}
										value={editedName}
										name='name' variant="outlined" fullWidth
										error={!!nickNameError} // Set error state based on validation
										helperText={nickNameError} // Show error message if validation fails
										InputProps={{
											inputProps: {
											autoComplete: 'off',
											maxLength: 15, 
											},
										}}
									/>

									<IconButton alignItems="center" size="small" title='Save Node name' onClick={() => saveName()}>
										<DoneIcon fontSize='small' color="success"/>							
									</IconButton>

									<IconButton alignItems="center" size="small" title='Cancel' onClick={() => setEditName(false)}>
										<ClearIcon fontSize='small' color="warning"/>							
									</IconButton>  
								
							
							</>)
							:
							(<>													
								<IconButton size="small" title='Click to edit Node name' onClick={() => setEditName(true)}>
								<BadgeTwoToneIcon fontSize='small' color="info"/>
								<Typography ml={1} textAlign="center" color='primary' variant="body2">{formData?.wallet_name}</Typography>
								</IconButton>  
							
							</>)

						}
			</Stack>
		
		</>
		
	);
}

function WalletFooter(props) {

	const userInfo = useSelector(state => state.userReducer.userSD)	
	const walletAddress=userInfo?.user_acc?.primary_wallet;
	const cardItem=props.cardItem;
	const displayToastMessage=props?.displayToastMessage;
	const walletType=cardItem?.wallet_type;

	const allowPrivateKeySend=(walletType == MEMBER_WALLET 
								|| walletType == IMPORTED_WALLET 
									|| walletType == FRANCHISEE_WALLET)

	const {sendPrivateKey,updatePrimaryWallet} = WalletAPI();	

	const changePrimaryWallet = async (walletAddress) => {
    
		if(!walletAddress || walletAddress == null || walletAddress == ''){	
			displayToastMessage(ERROR_TOAST,"Wallet address cannot be empty ");
			return false;
		}
	
		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			wallet_address: walletAddress
		};
	
		const responsedata = await updatePrimaryWallet( requestBody);
	  
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			displayToastMessage(SUCCESS_TOAST,"Success! "+responsedata.responseMessage);
			window.location.reload();
			return true;
		}else{
			console.error("Wallet update Request failed: " + responsedata.responseMessage);
			displayToastMessage(ERROR_TOAST,"Failed to update the Wallet "+responsedata.responseMessage);
			return false;
		}
		
	
	  };

	  const sendWalletPrivateKey = async () => {

		const requestBody = {
			email: userInfo?.email,                                             
			wallet_address: walletAddress		
		}
	
		const responsedata = await sendPrivateKey( requestBody);
	  
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			displayToastMessage(SUCCESS_TOAST,"Success! "+responsedata.responseMessage);
			return true;
		}else{
			console.error("Wallet Request failed: " + responsedata.responseMessage);
			displayToastMessage(ERROR_TOAST,"Failed to process Wallet request "+responsedata.responseMessage);
			return false;
		}
	
	  };

	  const [confirmationModal, setConfirmationModal] = useState(false); 	  
  
	  const openConfModal = async (e) => {   
		  e.preventDefault();     
		  setConfirmationModal(true);
	  }
  
	  const closeConfModal = async (response,topupLevel) => {           
		  
		  setConfirmationModal(false);
		  if(response === 'YES'){
			sendWalletPrivateKey(topupLevel)
		  }
	  }

	return (
		<>
			{
				(allowPrivateKeySend)?
				(
					<>
						<Stack direction="row" alignItems="center" justifyContent="space-between">

							<Button variant="contained" size='small' onClick={openConfModal}>
								Get Private Key
							</Button>

							{
								(cardItem.wallet_address === walletAddress)?
								(
									<>
										<Typography textAlign="center" variant="body1">{'Primary Wallet'}</Typography>
										
									</>
								)
								:
								(
									<>
										<Button variant="contained" size='small' onClick={()=>changePrimaryWallet(cardItem?.wallet_address )}>
											Change to Primary Wallet
										</Button>
									</>
								)
							}

						</Stack>
					</>
				)
				:
				(
					<>
						<Typography textAlign="center" variant="subtitle1">{'This is a shared wallet'}</Typography>
					</>
				)
			}


					{/* Confirmation modal */}
		{confirmationModal && <ConfirmationPopup closePopup={closeConfModal} 
								message={`Please confirm to send the Private Key to your Email?`}												
								desc={`Warning: Never disclose this key! Anyone with your private keys can steal any assets held in your account.`}
								/>}
		
		</>
		
	);
}


export default WalletCard;
