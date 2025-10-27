import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

import { Button, Grid, InputAdornment, LinearProgress, Stack, TextField } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Modal from '@mui/material/Modal';
import KeyIcon from '@mui/icons-material/Key';

import Typography from '@mui/material/Typography';
import WalletAPI from '../../api/walletapi';

import TollIcon from '@mui/icons-material/Toll';
import InputDrawDown from '@/utils/elements/InputDrawDown';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CurrencyBitcoinIcon from '@mui/icons-material/CurrencyBitcoin';
import { ERROR_TOAST, SUCCESS_TOAST } from '../../utils/constants';
import { SUCCESS_CODE } from '../../utils/errorcodes';
import { constructTxnLink, validateWalletAddress } from '../../web3/web3util';
import {transfertokenList_DDOptions } from './walletconfig';
import { GBUSD, GBXAU, USDT } from '@/utils/constants/appconstants';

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

const compName='GoldPopup';
export default function GoldPopup(props) {

  const userInfo = useSelector(state => state.userReducer.userSD)
  const displayToastMessage=props.displayToastMessage;
  const walletAddress=props.walletAddress;
  
  let title = 'Gold Token Buy/Sell';  
  let desc = 'Ensure sufficient BNB avaiable for gas fees';
  

  const callBackContent=props.callBackContent;
  const handleClose=props.closePopup;

  const {transactGoldToken,generateWalletTransferOTP,getGoldRate} = WalletAPI();

	const [loading, setLoading] = useState(false);
  const [otpGenerated, setOtpGenerated] = useState(false);
  const [modified, setModified] = useState(false);
	const [transferAmount, setTransferAmount] = useState(0);
	const [transferType, setTransferType] = useState();   
  const [txnHash, setTxnHash] = useState();
  const [txnResponse, setTxnResponse] = useState();
  const [otp, setOtp] = useState(); 
  const [buyCCY, setBuyCCY] = useState();

  const [goldRateData, setGoldRateData] = useState();
  const [goldRate, setGoldRate] = useState(0.0);
  const [goldOunceRate, setGoldOunceRate] = useState(0.0);
  const [goldValue, setGoldValue] = useState(0.0);

  const closeModal = () => {           
    setTransferAmount(0);
    setOtpGenerated(false);
    setTransferType(undefined);
    setTxnHash(undefined);
    setOtp(undefined);
    handleClose(modified);
  }

  const reset = () => {           
    setTransferAmount(0);    
    setTransferType(undefined);    
    setLoading(false);
    setOtpGenerated(false);
    setOtp(undefined);
    setTxnHash(undefined);    
  }

  const handleAmountChange = (event) => {
    const value = event.target.value;

    // Regex to match numbers with up to 2 decimal places
    const regex = /^\d+(\.\d{0,2})?$/;

    // Update state only if the input matches the regex or is empty
    if (regex.test(value) || value === "") {
      let goldVal=(goldRate>0)?(goldRate*value):0.0;
      setGoldValue(goldVal);
      setTransferAmount(value);
    }
   

	};

  const handleOTPChange = (e) => {
		const { name, value } = e.target;    
		setOtp(value)        
	};

  const fetchData = async () => {

        const responsedata = await getGoldRate({                                             
                                           email:userInfo?.email,                                                     
                                          });

        if( responsedata.responseCode === SUCCESS_CODE){        
          let goldRateData= responsedata.respObject.gold_rate;
          setGoldRateData(goldRateData); 
          let rate =(goldRateData)?goldRateData?.gold_rate:0.0;
          setGoldRate(rate);
          let ouncerate =(goldRateData)?goldRateData?.gold_ounce_rate:0.0;
          setGoldOunceRate(ouncerate);
          console.log(`${compName}: Gold Rate fetch completed. `,responsedata.respObject);
        }
        else{          
          setGoldRate(0.0);
          console.error(`${compName}: Unable to fetch Gold Rate. ` + responsedata.responseMessage);
        }
   
  }

  
  const transactGold = async () => {
    
    if(!validateTransfer()){
      return false;
    }

		setLoading(true);
		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			wallet_address: walletAddress,			
      token_name: buyCCY,
      transfer_type:transferType,  
			amount:transferAmount,
      otp:otp
		};
	
	  const responsedata = await transactGoldToken( requestBody);
		let result=false;
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			let walletRespObj=responsedata.respObject;
			let txnHash=walletRespObj?.txn_hash;

      setTxnResponse(walletRespObj);
			setTransferAmount(0);					
			setTxnHash(txnHash);
			setModified(true);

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

		if(!transferAmount || transferAmount <= 0){	
			displayToastMessage(ERROR_TOAST,"Amount should be greater than zero ");
			return false;
		}

    return true;

  }

  const buyGold = async (selBuyCCY) => {
    setBuyCCY(selBuyCCY);
    await generateTransferOTP( 'BUY');
  }

  const sellGold = async () => {
    setBuyCCY(GBXAU);
    await generateTransferOTP( 'SELL');
  }

  const generateTransferOTP = async (transferType) => {
    
    setTransferType(transferType);   
    if(!validateTransfer()){
      return false;
    }
	
		setLoading(true);
		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			wallet_address: walletAddress,
			transfer_type:transferType,
            			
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
 
  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, []);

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

                          <Stack direction="column" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={3}>     

                            <Typography id="transition-modal-title" variant="h3" component="h3" color={'white'}>
                                {'Transaction completed!'}
                            </Typography>
                          
                          </Stack>

                          <Stack direction="column" sx={{ mt: 2 , mb: 2}} alignItems="left" spacing={2}>     
                          
                          <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                              {`Gold Amount: ${txnResponse?.gold_amount} GBXAU`}
                          </Typography>

                          <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                              {`Gold Rate / gm: ${txnResponse?.gold_rate} GBUSD`}
                          </Typography>

                          <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                              {`Gold Rate / tOz: ${txnResponse?.gold_ounce_rate} GBUSD`}
                          </Typography>

                          <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                              {`Payment Amount: ${txnResponse?.payment_amount}`}
                          </Typography>

                          <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                              {`Service Charge: ${txnResponse?.service_charge}`}
                          </Typography>

                          <Typography id="transition-modal-title" variant="h5" component="h5" color={'white'}>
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

                      {
                        (goldRate > 0)?
                        (
                          <>
                              <WaitingOverlay loading={loading}>

                                <Stack direction="column" sx={{ mt: 2 , mb: 2}}  spacing={2} alignItems="center" justifyContent="space-between">

                                  <Grid container direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                                    
                                    <Grid item xs={9} >
                                      <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                                        {`Gold Rate`}
                                      </Typography>
                                      <Typography id="transition-modal-title" variant="h5" component="h4" color={'white'}>
                                        {`Gram rate : ${goldRate} GBUSD`}
                                      </Typography>
                                      <Typography id="transition-modal-title" variant="h5" component="h5" color={'white'}>
                                        {`Ounce rate: ${goldOunceRate} GBUSD`}
                                      </Typography>
                                    </Grid>

                                    <Grid item xs={12} >
                                      <Typography textAlign="left" color={'yellow'}>
                                          Enter the Gold token amount to transact : {GBXAU}
                                      </Typography>   
                                    </Grid>
                                    


                                  </Grid>

                                  <TextField
                                      label="Gold Token Amount"
                                      size="small"
                                      value={transferAmount}

                                      onChange={handleAmountChange}
                                      name="name"
                                      variant="outlined"
                                      fullWidth
                                      type="text" // Change to text to handle manual restrictions
                                      InputProps={{
                                        startAdornment: (
                                          <InputAdornment position="start">
                                            <TollIcon sx={{ color: 'yellow !important' }} />
                                          </InputAdornment>
                                        ),
                                        inputProps: {
                                          autoComplete: 'off',
                                          maxLength: 10,
                                          step: "1",
                                          min: "0",
                                          max: "99999.99",
                                        },
                                      }}
                                    />

                  
                                    <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                                        {`Gold token value: ${goldValue} GBUSD`}
                                    </Typography>

                                    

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
                                      
                                        <Button variant="contained" onClick={(e)=>transactGold(e)} >
                                            {`Submit OTP`}
                                        </Button>
                                      </>
                                    )
                                    :
                                    (
                                      <>
                                          
                                            <Stack direction="column" sx={{ mt: 2 , mb: 2}} alignItems="center" justifyContent="space-between" spacing={2}>
                                                <>
                                                  <Button variant="contained"  style={{ width: '150px', height: '30px' }} onClick={(e)=>buyGold(USDT)} >
                                                      Buy With USDT
                                                  </Button>

                                                  <Button variant="contained"  style={{ width: '150px', height: '30px' }} onClick={(e)=>buyGold(GBUSD)} >
                                                      Buy With GB-USD
                                                  </Button>                
                                                </>

                                                
                                              <Button variant="contained"  style={{ width: '150px', height: '30px' }} onClick={(e)=>sellGold(e)} >
                                                  {`Sell`}
                                              </Button>

                                            </Stack>

                                          

                                      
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
                        :
                        (
                          <>
                               <Stack direction="column" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>     

                                <Typography id="transition-modal-title" variant="h3" component="h3" color={'red'}>
                                    {'Gold rate unavailable!'}
                                </Typography>

                                <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                                  {`Please try after sometime`}
                                </Typography>

                                </Stack>
                          </>
                        )
                      }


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
