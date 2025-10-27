import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { maskWalletAddress } from '../../web3/web3util.jsx';


import InputDrawDown from '@/utils/elements/InputDrawDown.jsx';
import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import { Alert, Stack, Typography } from '@mui/material';
import ToastDisplay from '../../common/toastdisplay.jsx';
import MetaMaskConnectionStatus from '../../pages/MetaMaskConnectionStatus.jsx';
import { CASH_REWARD, rewards_DDOptions } from './matrixconfig.jsx';
import MyCashRewardList from './mycashrewardlist.jsx';


const compName='MyRewardsHome';
const MyRewardsHome = () => {

  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const userInfo = useSelector(state => state.userReducer.userSD);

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
    

  }, [searchValue]);

  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    

  }, []);


  const onDDChangeEvent = (code,value,displayValue,name,id) => {    
    setSearchValue(code)  
  };


  const pageName='My Rewards Home';

  return (
    <>
    	<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
      <PageHeaderSection PageName={pageName}/>

      { 
          (walletInfo?.walletAddress)?

            (

            <>       
            
              <Stack my={5} direction={{ xs: 'column', sm: 'row' }}
                  spacing={2} alignItems="center" justifyContent="space-between"
                >

                  <Typography fontSize="20px" textAlign="center"
                    fontWeight="400" borderBottom={2} borderColor="secondary.main"
                  >
                    Rewards for wallet : {maskWalletAddress(walletInfo?.walletAddress)}
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={6}>
                        <Typography fontSize="20px" textAlign="right" fontWeight="400" >
                            Reward Category: 
                        </Typography>

                        <InputDrawDown Name={'rewardType'} DrawDownList={rewards_DDOptions} 
                            OnOptionSelect={onDDChangeEvent} 
                            DefaultValue={searchValue} /> 

                    </Stack>

                  {/* <Button variant="contained" onClick={reload} startIcon={<RefreshIcon />}>
                        Refresh
                  </Button> */}

              </Stack>
              

              
              {renderComponent(searchValue,displayToastMessage)}     

            </>
            )
            :
            
            (
              <>  
                
                <MetaMaskConnectionStatus/>
              </>
            )
        }



    </>
  );
};


const componentMapping = {
  [CASH_REWARD]: MyCashRewardList,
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

export default MyRewardsHome;
