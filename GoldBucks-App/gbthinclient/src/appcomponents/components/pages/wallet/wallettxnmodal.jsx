import { forwardRef, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';


import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';
import { constructTxnLink, maskWalletAddress, validatePrivateKey, validateWalletAddress } from '@appcomponents/web3/web3util.jsx';

// MUI
import AccountBalanceWalletTwoToneIcon from '@mui/icons-material/AccountBalanceWalletTwoTone';
import BadgeTwoToneIcon from '@mui/icons-material/BadgeTwoTone';
import PaidIcon from '@mui/icons-material/Paid';

import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import CardHeader from '@basecomponents/cardHeader';
import Modal from '@basecomponents/modal';
import Collapse from '@mui/material/Collapse';
import Fade from '@mui/material/Fade';
import Grid from '@mui/material/Grid';
import Slide from '@mui/material/Slide';
import TextField from '@mui/material/TextField';
import Zoom from '@mui/material/Zoom';
import WalletAPI from '../../api/walletapi.jsx';
import { copyToClipboard2 } from '../../utils/util.jsx';
import { tokenList_DDOptions } from './walletconfig.jsx';
import InputDrawDown from '@/utils/elements/InputDrawDown.jsx';



const compName='WalletTxnModal';
const WalletTxnModal = (props) => {

  
  const userInfo = useSelector(state => state.userReducer.userSD);  
  const {transferToken} = WalletAPI();  

  const selWalletItem=props.selWalletItem

  const [modelUpdated, setModelUpdated] = useState(false);  
  
  const [toggleMessage, setToggleMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [variant, setVariant] = useState('');

  const clearMessage = () => {
    setToastMessage('');
    setVariant('');
  };
  const setErrorMessage = (message) => {
    displayToastMessage(ERROR_TOAST,message);
  };
  const setSuccessMessage = (message) => {
    displayToastMessage(SUCCESS_TOAST,message);
  };
  
  const displayToastMessage = (variant, message) => {
    setVariant(variant);
    setToastMessage(message);
    setToggleMessage(!toggleMessage);
  };

  const [txnData, setTxnData] = useState(null);

  const [formData, setFormData] = useState({ });
  const saveFormData = ( name, value) => {
    console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };



  const handleFieldChange = (e) => {
    const { name, value } = e.target;    
    saveFormData(name,value)        
  };

  const onDDChangeEvent = (code,displayValue,name,id) => {    
    saveFormData(name,code)  
  };
  
    
  useEffect(() => {        

    console.log(`${compName}: Use effect[] initialising`);     

  }, []);
 

  const closeModal = () => {
    clearMessage(); 
    props.closeFunction(modelUpdated);
   
  };

  const populateNValidate = () => {
    
    clearMessage();  
    

    if(!formData.token_name || formData?.token_name == null || formData.token_name == ''){
      setErrorMessage("Please select a valid transfer token");
      return false;
    }

    var check = validateWalletAddress(formData.to_wallet_address)
    if(check != null){
      setErrorMessage(check);
      return false;
    }

    return true;
  }

  
  const transferMyToken = async () => {
          
    if(populateNValidate()){

      const requestBody = {
        email: userInfo?.email,                
        wallet_address: selWalletItem.wallet_address,
        to_wallet_address: formData.to_wallet_address,
        chain_id: formData.chain_id,
        amount: formData.amount,
        token_name: formData.token_name
      };
      
      const responsedata = await transferToken( requestBody);
  
      if( responsedata.responseCode === SUCCESS_CODE){  
        let respObject=responsedata.respObject;        
        setSuccessMessage(responsedata.responseMessage);                       
        setModelUpdated(true);
        console.log(compName+": Transfer succesful.",respObject);  

        let walletTxnDTO= respObject.wallet_txn;
        setTxnData(walletTxnDTO);

      }else{
          setErrorMessage("Transfer failed: " + responsedata.responseMessage);
      }

    }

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

  const ModalTitle ='Transfer';
  const ModalBody =CreateModalBody(formData,selWalletItem,txnData,
                                    handleFieldChange,
                                    onDDChangeEvent,handleWalletAddressFieldChange);
  const ModalFooter =CreateModalFooter(transferMyToken,modelUpdated);
  

  return (
    <>
        {console.log(compName+': Rendering : ',formData)}

        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
        <BuildModal modalTitle={ModalTitle} modalBody={ModalBody} 
                    modalFooter={ModalFooter} closeModal={closeModal}

        />
    </>
  );
}


const SlideTransition = forwardRef((props, ref) => <Slide direction="up" ref={ref} {...props} />);
const CollapseTransition = forwardRef((props, ref) => <Collapse orientation="vertical" ref={ref} {...props} />);
const FadeTransition = forwardRef((props, ref) => <Fade ref={ref} {...props} />);
const ZoomTransition = forwardRef((props, ref) => <Zoom ref={ref} {...props} />);

const TRANSITIONS = {
	slide: SlideTransition,
	collapse: CollapseTransition,
	fade: FadeTransition,
	zoom: ZoomTransition,
};



function CreateModalBody(formData,selWalletItem,txnData,handleFieldChange, onDDChangeEvent,handleWalletAddressFieldChange) {

	return (
		<>

      <Card type="section">
        <CardHeader
          title="Transfer Tokens"
          subtitle="Select your token and enter the amount to transfer"
        />

          <Stack p={2} spacing={3}>

          {
              (txnData?.txn_hash) &&
            
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography textAlign="center" variant="h4" component="h6" color="success.main"
                  >

                    TXN hash: <span dangerouslySetInnerHTML={{ __html: constructTxnLink(txnData?.txn_hash) }}/>
                      
                </Typography>


              </Stack >
            }
      
        
            
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography textAlign="center" variant="h4" component="h6" color="primary"
                  onClick={() => copyToClipboard2(selWalletItem?.wallet_address)}
                  >
                   From Wallet: {maskWalletAddress(selWalletItem?.wallet_address)} 
                      
                </Typography>


              </Stack >
        
      
              {/* <Grid item xs={12} sm={12} md={12}>
                <TextField
                  label="Wallet Name"
                  onChange={handleFieldChange}
                  value={formData.wallet_name}
                  name='name'
                  variant="outlined"
                  fullWidth
                  helperText="Wallet names are for your referrence, can be changed later"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <BadgeTwoToneIcon />
                      </InputAdornment>
                    ),
                    inputProps: {
                      autoComplete: 'off',
                      maxLength: 40, 
                    },
                  }}
                />
              </Grid> */}

                          
              <Grid item xs={12} sm={12} md={12}>
                <TextField label="To Wallet Address" variant="outlined" 
                name='to_wallet_address'                
                value={formData?.to_wallet_address}
                onChange={handleWalletAddressFieldChange}
                helperText="Please enter the receiver's wallet address" fullWidth 
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AccountBalanceWalletTwoToneIcon />
                    </InputAdornment>
                  ),
                  inputProps: {
                    autoComplete: 'off',
                  },
                }}
                />

              </Grid>

              <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography  textAlign="right" >
                      Transfer Token: 
                  </Typography>

                  <InputDrawDown Name={'token_name'} DrawDownList={tokenList_DDOptions} 
                      OnOptionSelect={onDDChangeEvent} 
                      DefaultValue={formData?.token_name} /> 

              </Stack>

            
              <Grid item xs={12} sm={12} md={12}>
                <TextField label="Tranfer Amount" variant="outlined" 
                      name='amount'  
                      placeholder="Enter the transfer amount" fullWidth
                      onChange={handleFieldChange} type='number'
                      value={formData?.amount}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PaidIcon />
                          </InputAdornment>
                        ),
                        endAdornment: <InputAdornment position="end">.00</InputAdornment>,
                      }}
                />

              </Grid>


            <Divider />
              
          </Stack>
      </Card>

		</>
	);
}


function CreateModalFooter(transferMyToken,modelUpdated) {

	return (
		<>

      <Card type="section">
        {

            (modelUpdated)?(

              <Typography textAlign="center" variant="h6" component="h6">
                Transfer Successful.                  
              </Typography>
            )
            :
            (
              <Grid item xs={12} sm={6} md={6}>
                  <Button variant="contained" 
                      onClick={transferMyToken} type="submit">Transfer Token</Button> 
              </Grid>

            )


        }



      </Card>

		</>
	);
}

function BuildModal(props) {

  const [isBasicModal, setIsBasicModal] = useState(true);
	const [type, setType] = useState('underline');
	const [maxWidth, setMaxWidth] = useState('xs');
	const [padding, setPadding] = useState('false');
	const [transition, setTransition] = useState('fade');

  const ModalTitle =props.modalTitle;
  const ModalBody =props.modalBody;
  const ModalFooter =props.modalFooter;
  const closeModal =props.closeModal;


  return (
    <>

        <Modal
          type={type}
          openModal={isBasicModal}
          maxWidth={maxWidth}
          padding={padding === 'true'}
          fnCloseModal={closeModal}
          title={ModalTitle}
          TransitionComponent={TRANSITIONS?.[transition] || FadeTransition}
        >


          {
            ModalBody
          }

          
          <Divider />
          
          {
            ModalFooter
          }
				
			  </Modal>
         
        
    </>
  );

}


export default WalletTxnModal;
