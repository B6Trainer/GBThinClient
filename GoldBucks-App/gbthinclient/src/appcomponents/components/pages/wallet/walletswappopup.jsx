import * as React from 'react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate ,useLocation} from 'react-router-dom';

import { Button, Grid, IconButton, InputAdornment,Stack, LinearProgress, TextField } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';

import Typography from '@mui/material/Typography';
import WalletAPI from '../../api/walletapi';

import SendIcon from '@mui/icons-material/Send';
import RefreshIcon from '@mui/icons-material/Refresh';
import TokenIcon from '@mui/icons-material/Token';
import ClearIcon from '@mui/icons-material/Clear';
import DoneIcon from '@mui/icons-material/Done';
import SyncIcon from '@mui/icons-material/Sync';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CurrencyBitcoinIcon from '@mui/icons-material/CurrencyBitcoin';
import CurrencyExchangeIcon from '@mui/icons-material/CurrencyExchange';
import { ERROR_TOAST, SUCCESS_TOAST } from '../../utils/constants';
import { SUCCESS_CODE } from '../../utils/errorcodes';
import { constructTxnLink, maskWalletAddress } from '../../web3/web3util';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import { copyToClipboard2 } from '../../utils/util';
import { URI_COM_ACTIVATE } from '../../api/URL';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 350,
  height: 400,

  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const compName='WalletSwapPopup';
export default function WalletSwapPopup(props) {

  const userInfo = useSelector(state => state.userReducer.userSD)
  const userAcc=userInfo?.user_acc;
  const navigate = useNavigate();

  const displayToastMessage=props.displayToastMessage;
  const walletAddress=props.walletAddress;

  const communityWallet=(userAcc.wallet_status=='A')?true:false;


  let title = 'Swap GB-USD';  
  let tranferToAddress=walletAddress;
  let desc = 'GBUSD will be swapped to USDT';
  let sendBtnName = 'Swap';
  
  

  const callBackContent=props.callBackContent;
  const handleClose=props.closePopup;

  const {transferGBUSD} = WalletAPI();

	const [loading, setLoading] = useState(false);
  const [modified, setModified] = useState(false);
	const [transferAmount, setTransferAmount] = useState(0);
	const [toWalletAddress, setToWalletAddress] = useState(tranferToAddress);   
  const [txnHash, setTxnHash] = useState();//'0x3efd50c307fcf29694cc8a509fe4b5efb17665f245d3c88299fbc43cee45c82d'


  const closeModal = () => {           
    setTransferAmount(0);
    setToWalletAddress(undefined);
    setTxnHash(undefined);
    handleClose(modified);
  }

  const reset = () => {           
    setTransferAmount(0);   
    setLoading(false);
    setTxnHash(undefined);
    
  }

  const activatewallet = () => {           
    navigate(URI_COM_ACTIVATE);
    
  }

  const handleFieldChange = (e) => {
		const { name, value } = e.target;    
		setTransferAmount(value)        
	};

	const handleWalletChange = (e) => {
		const { name, value } = e.target;    
		setToWalletAddress(value)        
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
			displayToastMessage(ERROR_TOAST,"Swap amount should be greater than zero ");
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
			setTxnHash(txnHash);
			setModified(true);
			// let walletDetails=walletRespObj?.wallet_details;
			// let tokenBalancesList=walletDetails?.token_balance_list;
			// setWalletDetail(walletDetails);
			// setTokenBalancesList(tokenBalancesList);

			displayToastMessage(SUCCESS_TOAST,"Swap Success! with txn hash "+txnHash);
			result= true;
		}else{
			console.error("GBUSD Swap Request failed: " , responsedata);
			displayToastMessage(ERROR_TOAST,"GBUSD Swap Request failed: "+responsedata.responseMessage);
			result= false;
		}

		setLoading(false);
		
		return result;
	};

  return (

      <>     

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

              {
                (communityWallet)?
                (
                  <>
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


                        <IconButton size="small" title='Wallet Address' onClick={() => copyToClipboard2(toWalletAddress)}>
                            <AccountBalanceWalletIcon fontSize='small' color="info"/>					
                            <Typography textAlign="center" variant="h5" component="h6" color={'white'}>
                              {maskWalletAddress(toWalletAddress)} 				
                            </Typography>						
                        </IconButton>  
                            
                        {

                          (txnHash)?
                          (
                            <>

                                <Stack direction="column" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>     

                                  <Typography id="transition-modal-title" variant="h3" component="h3" color={'white'}>
                                      {'Swap successfully completed!'}
                                  </Typography>

                                  <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                                    Txn Hash: <a dangerouslySetInnerHTML={{ __html: constructTxnLink(txnHash) }}/>
                                  </Typography>
                                
                                </Stack>


                                <Stack direction="row" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>                 

                                  <Button variant="contained" onClick={(e)=>reset(e)} >
                                      Swap again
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
                                <Stack direction="row" alignItems="center" justifyContent="space-between">


                                  <TextField  label="Amount" size='big' onChange={handleFieldChange}
                                    value={transferAmount}
                                    name='name' variant="outlined" fullWidth helperText="Enter GBUSD amount to swap"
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
                                </Stack>



                                <Stack direction="row" sx={{ mt: 2 , mb: 2}} alignItems="center" justifyContent="space-between" spacing={6}>                 

                                  <Button variant="contained" onClick={(e)=>processTransferGBUSD(e)} >
                                      {sendBtnName}
                                  </Button>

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
                  </>
                )
                :
                (
                  <>

                  <Stack direction="column" alignItems="center" justifyContent="space-between" spacing={2}>
                    <Typography textAlign="center" variant="h5" component="h6" color={'white'}>
                      {maskWalletAddress(toWalletAddress)} 				
                    </Typography>		

                    <Typography textAlign="center" variant="h5" component="h6" color={'white'}>
                              {`Your wallet in not an active community wallet.`} 				
                    </Typography>		
                    <Typography textAlign="center" variant="h5" component="h6" color={'white'}>
                              {`Please activate your wallet to swap GBUSD.`} 				
                    </Typography>		

                    <Button variant="contained" onClick={(e)=>activatewallet(e)} >
                        Activate wallet
                    </Button>

                    </Stack>  
                  </>
                )

              }
              

              
            </Box>

          </Fade>

        </Modal>

      </>
  );
}
