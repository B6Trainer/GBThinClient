import { forwardRef, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';


import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';
import { maskWalletAddress, validatePrivateKey } from '@appcomponents/web3/web3util.jsx';

// MUI
import AccountBalanceWalletTwoToneIcon from '@mui/icons-material/AccountBalanceWalletTwoTone';
import BadgeTwoToneIcon from '@mui/icons-material/BadgeTwoTone';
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



const compName='ImportWalletModal';
const ImportWalletModal = (props) => {

  
  const userInfo = useSelector(state => state.userReducer.userSD);

  
  const {createWallet,importWallet} = WalletAPI();
  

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

  
  
    
  useEffect(() => {        

    console.log(`${compName}: Use effect[] initialising`);     

  }, []);
 

  const closeModal = () => {
    clearMessage(); 
    props.closeFunction(modelUpdated);
   
  };

  const populateNValidate = () => {
    
    clearMessage();  
    

    if(!formData.private_key || formData?.private_key == null || formData.private_key == ''){
      setErrorMessage("Please enter a valid private key");
      return false;
    }

    var check = validatePrivateKey(formData.private_key)
    if(check != null){
      setErrorMessage(check);
      return false;
    }

    return true;
  }

  
  const importMyWallet = async () => {
          
    if(populateNValidate()){

      const requestBody = {
        email: userInfo?.email,        
        private_key: formData.private_key,
        wallet_address: formData.wallet_address,
        wallet_name: formData.wallet_name,

      };
      
      const responsedata = await importWallet( requestBody);
  
      if( responsedata.responseCode === SUCCESS_CODE){  
        let respObject=responsedata.respObject;
        setSuccessMessage(responsedata.responseMessage);               
        setModelUpdated(true);
        console.log(compName+": Import succesful.",respObject);  
        saveFormData("wallet_address",respObject?.wallet?.wallet_address)   
        saveFormData("wallet_name",respObject?.wallet?.wallet_name)       

      }else{
          setErrorMessage("Import failed: " + responsedata.responseMessage);
      }

    }

  };

  const ModalTitle ='Import Wallet';
  const ModalBody =CreateModalBody(formData,handleFieldChange);
  const ModalFooter =CreateModalFooter(importMyWallet,modelUpdated);
  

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



function CreateModalBody(formData,handleFieldChange) {

	return (
		<>

      <Card >
        <CardHeader
          title="Import Wallet"
          subtitle="Enter the private key to import the wallet from Blockchain network"
        />

          <Stack p={2} spacing={3}>
        
            {
              (formData?.wallet_address) &&
            
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography textAlign="center" variant="h4" component="h6" color="primary"
                  onClick={() => copyToClipboard2(formData?.wallet_address)}
                  >
                    Wallet: {maskWalletAddress(formData?.wallet_address)} 
                      
                </Typography>


              </Stack >
            }
      
              <Grid item xs={12} sm={12} md={12}>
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
              </Grid>
         

            
              <Grid item xs={12} sm={12} md={12}>
                <TextField label="Private Key" variant="outlined" 
                name='private_key'                
                value={formData.private_key}
                onChange={handleFieldChange}
                disabled={formData?.wallet_address !== undefined}
                helperText="Please enter the private key of the wallet Address" fullWidth 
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


            <Divider />
              
          </Stack>
      </Card>

		</>
	);
}


function CreateModalFooter(importMyWallet,modelUpdated) {

	return (
		<>

      <Card type="section">
        {

            (modelUpdated)?(

              <Typography textAlign="center" variant="h6" component="h6"

              >
                Wallet Imported. You can close this window.
                  
              </Typography>
            )

            :
            (
              <Grid item xs={12} sm={6} md={6}>
                  <Button variant="contained" 
                      onClick={importMyWallet} type="submit">Import Wallet</Button> 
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


export default ImportWalletModal;
