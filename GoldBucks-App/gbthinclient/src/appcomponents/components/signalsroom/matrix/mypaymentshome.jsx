import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import MatrixAPI from '../../api/matrixapi.jsx';
import { SUCCESS_CODE } from '../../utils/errorcodes.jsx';
import { maskWalletAddress } from '../../web3/web3util.jsx';
import PaymentsList from './paymentslist.jsx';


import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Button, Stack, Typography } from '@mui/material';


const compName='MyPaymentsHome';
const MyPaymentsHome = () => {

  
  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletAddress=userInfo.user_acc?.primary_wallet;

  const {getMyPayment} = MatrixAPI();
  const [paymentList, setPaymentList] = useState({ });

  
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const clearMessage = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };


  const fetchData = async () => {

    if(userInfo?.email !=null){

        
        const responsedata = await getMyPayment({ 
                                            email:userInfo?.email,
                                            wallet_address:walletAddress,                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setPaymentList( responsedata.respObject.payments_list);   
          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
          setErrorMessage("Unable to fetch Payment details.");
        console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }
  

    }else{
        
        setErrorMessage("Unable to fetch details. User not logged in");
        console.error(`${compName}: Unable to fetch details. User not logged in `);
    }
   

  }

  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, []);

  const reload = async (e) => {      
        
    e.preventDefault();    
    clearMessage();
    fetchData();

  }

  const pageName='My Payments';

  return (
    <>
      <PageHeaderSection PageName={pageName}/>


            <>       
            
              <Stack my={5} direction={{ xs: 'column', sm: 'row' }}
                  spacing={2} alignItems="center" justifyContent="space-between"
                >

                  <Typography fontSize="20px" textAlign="center"
                    fontWeight="400" borderBottom={2} borderColor="text.highlight" color={'text.secondary'}
                  >
                    Payments from wallet : {maskWalletAddress(walletAddress)}
                  </Typography>

                  <Button variant="contained" onClick={reload} startIcon={<RefreshIcon />}>
                        Refresh
                  </Button>

              </Stack>
              
              <PaymentsList paymentsList={paymentList}/>

            </>



    </>
  );
};

export default MyPaymentsHome;
