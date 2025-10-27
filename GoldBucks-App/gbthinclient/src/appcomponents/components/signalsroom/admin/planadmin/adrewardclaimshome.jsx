import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'


import AdPaymentsList from './adpaymentslist.jsx';

import { SUCCESS_CODE } from '../../../utils/errorcodes.jsx';
import MatrixAdminAPI from '../../../api/matrixadminapi.jsx';


import { Alert, Button, Stack, Typography } from '@mui/material';
import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';



import ToastDisplay from '@/appcomponents/components/common/toastdisplay.jsx';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

import { ERROR_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import { CASH_REWARD, GOLD_REWARD, TRADING_REWARD, rewards_DDOptions } from '../../matrix/matrixconfig.jsx';
import InputDrawDown from '@/utils/elements/InputDrawDown.jsx';
import AdCashRewardList from './adcashrewardlist.jsx';


const compName='AdRewardClaimsHome';
const AdRewardClaimsHome = () => {

  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  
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



  useEffect(() => {    
    
    console.log(compName+": Use effect[searchValue] initialising");    
    //fetchData();

  }, [searchValue]);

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

  const onDDChangeEvent = (code,value,displayValue,name,id) => {    
    setSearchValue(code)  
  };


  const pageName='Rewards Claim';

  return (
    <>
      {console.log(compName+': Rendering.. ',searchValue)}
		  <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
      <PageHeaderSection PageName={pageName}/>

      <Stack my={2} direction={{ xs: 'column', sm: 'row' }}
                  spacing={2} alignItems="center" justifyContent="space-between">

                    <Stack direction="row" alignItems="center" spacing={6}>
                        <Typography fontSize="20px" textAlign="right" fontWeight="400" >
                            Reward Category: 
                        </Typography>

                        <InputDrawDown Name={'rewardType'} DrawDownList={rewards_DDOptions} 
                            OnOptionSelect={onDDChangeEvent} 
                            DefaultValue={searchValue} /> 

                    </Stack>

                  {
                    (searchValue)?
                    (
                      <>                      
                          <Alert severity="info">		
                              <div>You have selected -  </div>
                              <div>
                                {rewards_DDOptions.find(option => option.code === searchValue)?.displayValue}
                              </div>                              
                          </Alert>  

                      </>
                    ):
                    (
                      <>
                          <Typography
                            fontSize="15px" textAlign="center"fontWeight="200" borderBottom={0} borderColor="secondary.main">
                            *Select a Reward Category to view the details
                          </Typography>
                      </>
                    )

                    
                  }
   

      </Stack>

      {renderComponent(searchValue,displayToastMessage)}     
        
     


    </>
  );
};

const componentMapping = {
  [CASH_REWARD]: AdCashRewardList,
  //[GOLD_REWARD]: AdCashRewardList,
  //[TRADING_REWARD]: AdCashRewardList,
  // Add other mappings here
};

// Function to render the reward list component
const renderComponent = (searchValue,displayToastMessage) => {
  const Component = componentMapping[searchValue];
  if (Component) {
    return <Component displayToastMessage={displayToastMessage} />;
  } else {
    return (
      <Alert severity="info">
        {/* ["error","info","success","warning"] */}
          Reward Category not available at the moment
      </Alert>
    );
  }
};

export default AdRewardClaimsHome;
