import { useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Grid, InputAdornment, LinearProgress, Stack, TextField } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Modal from '@mui/material/Modal';
import KeyIcon from '@mui/icons-material/Key';

import Typography from '@mui/material/Typography';
import WalletAPI from '../../api/walletapi';

import InputDrawDown from '@/utils/elements/InputDrawDown';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CurrencyBitcoinIcon from '@mui/icons-material/CurrencyBitcoin';
import { ERROR_TOAST, SUCCESS_TOAST } from '../../utils/constants';
import { SUCCESS_CODE } from '../../utils/errorcodes';
import { constructTxnLink, validateWalletAddress } from '../../web3/web3util';
import {transfertokenList_DDOptions } from './walletconfig';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 350,
  height: 450,

  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  
};

const compName='WalletTransferPopup';
export default function WalletTransferPopup(props) {

  const userInfo = useSelector(state => state.userReducer.userSD)
  const displayToastMessage=props.displayToastMessage;
  const walletAddress=props.walletAddress;
  
  let title = 'Transfer Token';  
  let desc = 'Ensure sufficient BNB avaiable for gas fees';
  

  const callBackContent=props.callBackContent;
  const handleClose=props.closePopup;

  const {transferGBToken,generateWalletTransferOTP} = WalletAPI();

	const [loading, setLoading] = useState(false);
  const [otpGenerated, setOtpGenerated] = useState(false);
  const [modified, setModified] = useState(false);
	const [transferAmount, setTransferAmount] = useState(0);
	const [toWalletAddress, setToWalletAddress] = useState();   
  const [txnHash, setTxnHash] = useState();
  const [otp, setOtp] = useState(); 


  const closeModal = () => {           
    setTransferAmount(0);
    setOtpGenerated(false);
    setToWalletAddress(undefined);
    setTxnHash(undefined);
    setOtp(undefined);
    handleClose(modified);
  }

  const reset = () => {           
    setTransferAmount(0);    
    setToWalletAddress(undefined);    
    setLoading(false);
    setOtpGenerated(false);
    setOtp(undefined);
    setTxnHash(undefined);    
  }

  const handleFieldChange = (e) => {
		const { name, value } = e.target;    
		setTransferAmount(value)        
	};

  const handleOTPChange = (e) => {
		const { name, value } = e.target;    
		setOtp(value)        
	};

	const handleWalletChange = (e) => {
		const { name, value } = e.target;    
		setToWalletAddress(value)        
	};

  const handleWalletAddressFieldChange = (e) => {  

    const { name, value } = e.target;  

    var validAddress=(validateWalletAddress(value)==null)? true:false;     
    
    if(validAddress){
      saveFormData(name,value)   
    }else{
      setErrorMessage("Invalid wallet address format: "+value);
    }
        
  };

  const processTransferGBUSD = async () => {
    
    if(!validateTransfer()){
      return false;
    }

		setLoading(true);
		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			wallet_address: walletAddress,
			to_wallet_address:toWalletAddress,
      token_name: selectedToken,
			amount:transferAmount,
      otp:otp
		};
	
	  const responsedata = await transferGBToken( requestBody);
		let result=false;
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			let walletRespObj=responsedata.respObject;
			let txnHash=walletRespObj?.txn_hash;

			setTransferAmount(0);					
			setTxnHash(txnHash);
			setModified(true);
			// let walletDetails=walletRespObj?.wallet_details;
			// let tokenBalancesList=walletDetails?.token_balance_list;
			// setWalletDetail(walletDetails);
			// setTokenBalancesList(tokenBalancesList);

			displayToastMessage(SUCCESS_TOAST,"Transfer Completed! ");
			result= true;
		}else{
			console.error("Transfer Request failed: " , responsedata);
			displayToastMessage(ERROR_TOAST,"Transfer Request failed: "+responsedata.responseMessage);
			result= false;
		}

		setLoading(false);
		
		return result;
	};

  const validateTransfer = () => {

    if(!selectedToken || selectedToken == null || selectedToken == ''){	
			displayToastMessage(ERROR_TOAST,"Transfer Token cannot be empty ");
			return false;
		}


		if(!walletAddress || walletAddress == null || walletAddress == ''){	
			displayToastMessage(ERROR_TOAST,"Wallet address cannot be empty ");
			return false;
		}

		if(!toWalletAddress || toWalletAddress == null || toWalletAddress == ''){	
			displayToastMessage(ERROR_TOAST,"To Wallet address cannot be empty ");
			return false;
		}

    var check = validateWalletAddress(toWalletAddress)
    if(check != null){
      displayToastMessage(ERROR_TOAST,`To Address: ${check}`);
      return false;
    }

		if(!transferAmount || transferAmount <= 0){	
			displayToastMessage(ERROR_TOAST,"Transfer amount should be greater than zero ");
			return false;
		}

    return true;

  }
  const generateTransferOTP = async () => {
    
    if(!validateTransfer()){
      return false;
    }
	
		setLoading(true);
		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			wallet_address: walletAddress,
			to_wallet_address:toWalletAddress,
      token_name: selectedToken,
			amount:transferAmount
		};
	
	  const responsedata = await generateWalletTransferOTP( requestBody);
		let result=false;
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			
      setOtpGenerated(true);
			
			displayToastMessage(SUCCESS_TOAST,"OTP Generated! Please check your email / Telegram ");
			result= true;
		}else{
			console.error("OTP generation failed: " , responsedata);
			displayToastMessage(ERROR_TOAST,"OTP generation failed: "+responsedata.responseMessage);
			result= false;
		}

		setLoading(false);
		
		return result;
	};

  var [selectedToken, setSelectedToken] = useState('1');  
  const onDDChangeEvent = (code,value,displayValue,name,id) => {    
    setSelectedToken( code); 
    selectedToken=code;
    if(props.OnOptionSelect){
      props.OnOptionSelect(code,value,displayValue,name,id);
    }
    
  };

  return (

      <>     
			{console.log(compName+': Rendering : ',walletAddress)}
        <Modal
          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          open={open}
          onClose={closeModal}
          closeAfterTransition
          slots={{ backdrop: Backdrop }}
          slotProps={{
            backdrop: {
              timeout: 500,
            },
          }}
        >

          <Fade in={open}>

            <Box sx={style}  className='background-glossy' >
              
              <Stack direction="column" alignItems="center" justifyContent="space-between">
                <Typography id="transition-modal-title" variant="h3" component="h3" color={'white'}>
                    {title}
                </Typography>

                {loading &&  <LinearProgress color={'primary'} />}

                {
                    desc && 
                    <Typography variant="h5" id="transition-modal-description" sx={{ mt: 2 , mb: 2}} color={'white'}>
                    {desc}
                  </Typography>
                }

                <Stack direction="column" alignItems="center" justifyContent="space-between">

                      

                  {

                    (txnHash)?
                    (
                      <>

                          <Stack direction="column" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>     

                            <Typography id="transition-modal-title" variant="h3" component="h3" color={'white'}>
                                {'Transfer completed!'}
                            </Typography>

                            <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                              Txn Hash: <a dangerouslySetInnerHTML={{ __html: constructTxnLink(txnHash) }}/>
                            </Typography>
                          
                          </Stack>


                          <Stack direction="row" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>                 

                            <Button variant="contained" onClick={(e)=>reset(e)} >
                                Transfer again
                            </Button>

                            <Button variant="contained" onClick={(e)=>closeModal()} >
                                Close
                            </Button>
                          </Stack>
                      
                      </>
                    )
                    :
                    (
                      <>
                          <WaitingOverlay loading={loading}>



                          <Stack direction="column" sx={{ mt: 2 , mb: 2}}  spacing={2} alignItems="center" justifyContent="space-between">

                            <Grid container direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                              
                              <Grid item xs={3}>
                                <Typography textAlign="right" fontWeight="400"  color={'text.hint'}>
                                    Token: 
                                </Typography>
                              </Grid>
                              
                              <Grid item xs={9}>
                                <InputDrawDown width={150} id={'transfer_token'} DrawDownList={transfertokenList_DDOptions} 
                                          OnOptionSelect={onDDChangeEvent} 
                                          DefaultValue={selectedToken}
                                          sx={{ width: '100px', '& .MuiInputBase-root': { width: '100px' } }}
                                            />  
                              </Grid>

                            </Grid>
  

                            <TextField  label="To Wallet Address" size='small' onChange={handleWalletChange}
                              value={toWalletAddress}
                              name='towallet' variant="outlined" fullWidth
                              InputProps={{
                                startAdornment: (
                                <InputAdornment position="start">
                                  <AccountBalanceWalletIcon />
                                </InputAdornment>
                                ),
                                inputProps: {
                                  autoComplete: 'off',
                                  maxLength: 45,
                                  },
                              }}
                            />

                            <TextField  label="Amount" size='small' onChange={handleFieldChange}
                              value={transferAmount}
                              name='name' variant="outlined" fullWidth
                              type="number"
                              InputProps={{
                                startAdornment: (
                                <InputAdornment position="start">
                                  <CurrencyBitcoinIcon />
                                </InputAdornment>
                                ),
                                inputProps: {
                                  autoComplete: 'off',
                                  maxLength: 40,
                                  step: "1", // Increment by 0.01 for decimal input
                                  min: "0", // Set minimum value
                                  max: "99999.99", // Set maximum value to control input range
                                  pattern: "^[0-9]*\\.?[0-9]{0,2}$", // Restrict to 2 decimals
                                },
                              }}
                            />

                            {
                              (otpGenerated) &&
                              <>
                                <TextField  label="OTP" size='small' onChange={handleOTPChange}
                                  value={otp}
                                  name='otp' variant="outlined" fullWidth
                                  InputProps={{
                                    startAdornment: (
                                    <InputAdornment position="start">
                                      <KeyIcon />
                                    </InputAdornment>
                                    ),
                                    inputProps: {
                                      autoComplete: 'off',
                                      maxLength: 45,
                                      },
                                  }}
                                />
                                  
                                <Typography variant="h5" id="transition-modal-description" sx={{ mt: 2 , mb: 2}} color={'white'}>
                                  {`Please check your Email or Telegram for the OTP`}
                                </Typography>
                              </>

                            }

                          </Stack>

                          <Stack direction="row" sx={{ mt: 2 , mb: 2}} alignItems="center" justifyContent="space-between" spacing={6}>

                            {
                              (otpGenerated)?
                              (
                                <>
                                
                                  <Button variant="contained" onClick={(e)=>processTransferGBUSD(e)} >
                                      {`Submit OTP`}
                                  </Button>
                                </>
                              )
                              :
                              (
                                <>
                                  <Button variant="contained" onClick={(e)=>generateTransferOTP(e)} >
                                      {`Transfer`}
                                  </Button>
                                
                                </>
                              )
                            }





                            <Button variant="contained" onClick={(e)=>closeModal('NO')} >
                                Cancel
                            </Button>
                          </Stack>

                          </WaitingOverlay>

                      </>
                    )

                  }


                </Stack>
               

              </Stack>
              
            </Box>

          </Fade>

        </Modal>

      </>
  );
}
