import UserAPI from '@/appcomponents/components/api/userapi.jsx';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';


import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import DropDown from '@/appcomponents/components/utils/dropdown';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes.jsx';
import { maskWalletAddress, validateWalletAddress } from '@/appcomponents/components/web3/web3util';
import { accountStatus_DDOptions } from '@/utils/constants/GeneralDDConstants';
import { Alert, Typography } from '@mui/material';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import PostAddIcon from '@mui/icons-material/PostAdd';
import IconButton from '@mui/material/IconButton';
import AddLinkIcon from '@mui/icons-material/AddLink';
import { copyToClipboard2 } from '@/appcomponents/components/utils/util';
import WifiTetheringOffIcon from '@mui/icons-material/WifiTetheringOff';

const compName='CryptoAccountModal';
const CryptoAccountModal = (props) => {

  const {updCryptoAccount} = UserAPI();
  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const selAccount=props.cryptoAccount;
  


  const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
 
	const displayToastMessage = (variant, message) => {
		if(variant == null){
			setVariant(null);
			setToastMessage('');
		}else{
			setVariant(variant);
			setToastMessage(message);
		}		
		setToggleMessage(!toggleMessage);
	};


  const clearMessage = () => {
    displayToastMessage(null,null);
  };


  const [formData, setFormData] = useState({ ...selAccount });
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

  const registerWallet = (name) => {
   
    if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
      displayToastMessage(ERROR_TOAST,'Please connect your wallet to register.');            
      return;
    }
    
    saveFormData(name,walletInfo?.walletAddress)        
  };

  const deRegisterWallet = (name) => {

    saveFormData(name,undefined)        
  };



  
  const onDDChangeEvent = (code,value,displayValue,name,id) => {    

    saveFormData(name,value);   
    
  };

  const fetchData = async () => {


        if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
            displayToastMessage(ERROR_TOAST,'Please connect your wallet to register.');            
            return;
        }

  }


    
  useEffect(() => {    
    console.log(compName+" Use effect[] initialising"); 
    fetchData();     
  }, []);

  const populateNValidate = () => {
    
    clearMessage();  
    

    if(!formData.account_name || formData?.account_name == null || formData.account_name == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Account Name ");
      return false;
    }

    // if(!formData.account_holder_name || formData?.account_holder_name == null || formData.account_holder_name == ''){
    //   displayToastMessage(ERROR_TOAST,"Please enter a valid Account Holder Name ");
    //   return false;
    // }

    if(!formData.wallet_address || formData?.wallet_address == null || formData.wallet_address == ''){

      displayToastMessage(ERROR_TOAST,"Please connect your Wallet to register");
      return false;
    }

    var check = validateWalletAddress(formData.wallet_address)
    if(check != null){
      displayToastMessage(ERROR_TOAST,check);
      return false;
    }

    return true;
  }

 
  const SaveDetails = async (e) => {
      
    e.preventDefault();

    try {

      if(populateNValidate()){
      
        var requestBody ={ 
            email:userInfo?.email,
            user_email:userInfo?.email,         
            crypto_account: formData      
        }
    
        const responsedata = await updCryptoAccount(requestBody);         
  
        if( responsedata.responseCode === SUCCESS_CODE){            
            displayToastMessage(SUCCESS_TOAST,responsedata.responseMessage);  
  
        }else{        
            displayToastMessage(ERROR_TOAST,"Update failed: " + responsedata.responseMessage);
        }
      } 
      
      

    } catch (error) {
        
        displayToastMessage(ERROR_TOAST,"Unexpected error - Crypto account detail update failed. ");
        console.error(compName+': Error while Crypto account detail update:', error);

    }
  };

  const closeModal = () => {
    props.closeFunction();
    clearMessage();    
  };


  return (
    <>
        {console.log(compName+': Rendering : ',formData)}

        {
          (variant && variant!=null) &&
          
          <Alert variant='filled' severity={variant}>		
          {/* ["error","info","success","warning"]*/}
              {toastMessage}
          </Alert> 


        }

        <Card type="section">
          <Stack spacing={2}>
            <TextField label="Account Name " variant="outlined"  name='account_name' size='small' helperText='Only for your reference'                     
                  onChange={handleFieldChange} defaultValue={formData?.account_name}  autoComplete="off" />
            {/* <TextField label="Account Holder Name " variant="outlined" fullWidth 
                   name='account_holder_name' helperText='Only for your reference'                    
                   size='small' onChange={handleFieldChange} defaultValue={formData?.account_holder_name}  autoComplete="off"/> */}
            


              <Stack direction="row">

              {
                (formData?.wallet_address)?
                (
                  <>
                      <Typography variant="body1" color="textprimary" 
                        alignContent={'center'} onClick ={()=>copyToClipboard2(formData?.wallet_address)}>
                        {maskWalletAddress(formData?.wallet_address)}
                      </Typography>     
                      <IconButton size="medium"  name='wallet_address'  title='Deregister the Wallet' 
                        onClick={()=>(deRegisterWallet('wallet_address'))}>
                            <WifiTetheringOffIcon fontSize="inherit" color='warning' />
                      </IconButton>               
                  </>
                )
                :
                (
                  <>
                      <Typography variant="body1" color="textprimary" alignContent={'center'}>
                        {(formData?.wallet_address)?
                            maskWalletAddress(formData?.wallet_address)
                            :"Wallet address is empty, Click here to register -> "} 
                      </Typography>
                      <IconButton size="medium"  name='wallet_address'  title='Register the connected Wallet' 
                            onClick={()=>(registerWallet('wallet_address'))}>
                            <AddLinkIcon fontSize="inherit" color='success' />
                      </IconButton>
                  </>
                )
              }
              
              </Stack>  
            
                {
                  (selAccount)&&


                
                  <Stack direction="row" spacing={2} alignItems="center" >
                      
                      <Typography variant="body1" color="textSecondary">
                        Status
                      </Typography>
                      <DropDown                            
                        ddName={"status"}
                        dd_Options={accountStatus_DDOptions}
                        selectedValue={formData?.status} 
                        onChange={onDDChangeEvent}
                        isEditable={true}
                      /> 

                    </Stack>
                  }


            <Button variant="contained" size="small" disableElevation  onClick={SaveDetails}>
                  Save
            </Button>
          </Stack>

        </Card>
          
        
    </>
  );
}

export default CryptoAccountModal;
