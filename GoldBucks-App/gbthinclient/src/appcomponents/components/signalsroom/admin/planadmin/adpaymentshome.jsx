import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'


import AdPaymentsList from './adpaymentslist.jsx';

import { SUCCESS_CODE } from '../../../utils/errorcodes.jsx';
import MatrixAdminAPI from '../../../api/matrixadminapi.jsx';


import { Alert, Button, Stack, Typography } from '@mui/material';
import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';


import { maskWalletAddress,validateWalletAddress } from '@appcomponents/web3/web3util.jsx';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay.jsx';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { EMPTY_ADDRESS } from '@/appcomponents/components/web3/web3config.jsx';
import { ERROR_TOAST } from '@/appcomponents/components/utils/constants.jsx';

const compName='AdPaymentsHome';
const AdPaymentsHome = () => {

    
  const userInfo = useSelector(state => state.userReducer.userSD);
  
  const {getAdPayment} = MatrixAdminAPI();
  const [paymentList, setPaymentList] = useState({ });
  const [searchValue, setSearchValue] = useState();  
  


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


  const fetchData = async () => {

    if(userInfo?.email !=null){

        
        var addressValue=(searchValue)?searchValue:EMPTY_ADDRESS;
        const responsedata = await getAdPayment({ 
                                            email:userInfo?.email,
                                            wallet_address:addressValue,                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setPaymentList( responsedata.respObject.payments_list);   
          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
          
          displayToastMessage(ERROR_TOAST,'Unable to fetch Payment details.');
          console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }
  

    }else{
        displayToastMessage(ERROR_TOAST,'Unable to fetch details. User is not logged in');        
        console.error(`${compName}: Unable to fetch details. User is not logged in `);
    }
   

  }

  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    //fetchData();

  }, []);

  const reload = async (e) => {      
        
    e.preventDefault();    
    displayToastMessage(null,null);    
    fetchData();

  }

  const handleFieldChange = (e) => {
    const { name, value } = e.target;    
    setSearchValue(value)        
  };

  const search = (e) => {  

    displayToastMessage(null,null);    

    var validAddress=true;
    if(searchValue == undefined || searchValue == null || searchValue ==''){
      //displayToastMessage(ERROR_TOAST,"Enter a valid wallet address : "+searchValue);  
      setSearchValue(EMPTY_ADDRESS);        
    }else{
      validAddress=(validateWalletAddress(searchValue)==null)? true:false;     
    }
    
    if(validAddress){
      fetchData();    
    }else{
      setPaymentList({});   
      displayToastMessage(ERROR_TOAST,"Enter a valid wallet address : "+searchValue);         
    }
        
  };


  const pageName='Payments';

  return (
    <>
		  <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
      <PageHeaderSection PageName={pageName}/>


          <>             
       
                <Stack my={2} direction={{ xs: 'column', sm: 'row' }}
                  spacing={2} alignItems="center" justifyContent="space-between">

                    <Stack direction="row" alignItems="center" spacing={6}>
                        <Typography fontSize="20px" textAlign="right" fontWeight="400" >
                            Wallet address: 
                        </Typography>

                        <TextField
                              label="Enter Wallet  Id" onChange={handleFieldChange} value={searchValue}
                              name='wallet_address' variant="outlined" size='small'  fullWidth
                              helperText="Enter the node id that you wish to search"
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <AccountBalanceWalletIcon color='primary'/>
                                  </InputAdornment>
                                ),
                                inputProps: {
                                  autoComplete: 'off',
                                  maxLength: 42, 
                                },
                              }}
                            /> 

                        <Button variant="contained" onClick={search} type="submit">Search</Button> 
                    </Stack>

                  {
                    (searchValue)?
                    (
                      <>
                      
                          <Alert severity="info">		
                          {/* ["error","info","success","warning"]*/}
                              <div>
                              You have selected -  
                              </div>
                              <div>
                              Wallet Address: {maskWalletAddress(searchValue)}
                              </div>
                              
                          </Alert>  

                      </>
                    ):
                    (
                      <>
                          <Typography
                            fontSize="15px" textAlign="center"fontWeight="200" borderBottom={0} borderColor="secondary.main">
                            *Select a Wallet Address to view the payments
                          </Typography>
                      </>
                    )

                    
                  }
   

                </Stack>
   
            
            {
                (searchValue)?
                (
                  <>                                            
                    <AdPaymentsList paymentsList={paymentList}/>
                  </>
                ):
                (
                  <Alert severity="info">		
                  {/* ["error","info","success","warning"]*/}
                      Please select a node to view the details
                  </Alert>  
                )
                
            }

          </>




    </>
  );
};

export default AdPaymentsHome;
