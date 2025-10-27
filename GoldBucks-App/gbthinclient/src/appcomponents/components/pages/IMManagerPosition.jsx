import React, {useRef, useState, useEffect,forwardRef} from 'react';
import {useSelector} from 'react-redux'

import { maskWalletAddress ,maskTXNHash, constructTxnLink} from '@appcomponents/web3/web3util.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';

// MUI
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

import { copyToClipboard2 } from '@appcomponents/utils/util';
import { Alert, IconButton } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import USDTWeb3API from '@appcomponents/web3/api/usdtweb3api.jsx';
import IMUSDWeb3API from '@appcomponents//web3/api/imusdweb3api';

const compName='IMManagerPosition';
const IMManagerPosition = (props) => {

  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);

  const view = (props?.view)?true:false;

  const { getBalanceAndAllowance :checkUSDTBalance } = USDTWeb3API();
  const { getBalanceAndAllowance :checkIMUSDBalance} = IMUSDWeb3API();

  const [toggleMessage, setToggleMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [variant, setVariant] = useState('');

  const clearMessage = () => {
    setToastMessage('');
    setVariant('');
  };

  const displayToastMessage = (variant, message) => {
    setVariant(variant);
    setToastMessage(message);
    setToggleMessage(!toggleMessage);
  };


  const [formData, setFormData] = useState({ });
  const saveFormData = ( name, value) => {
    console.info(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };
  
  useEffect(() => {    
    console.log(compName+"Use effect[] initialising");   
    fetchData();   
  }, []);


  useEffect(() => {    
    console.log(compName+"Use effect[walletInfo] initialising");   
    fetchData();   
  }, [walletInfo]);

  const fetchData = async () => {

    if(!walletInfo || !walletInfo?.validChain){

      saveFormData('usdt_value',0.0);
      saveFormData('usdt_allowance',0.0);
      saveFormData('imUsd_value',0.0);
      saveFormData('imUsd_allowance',0.0);
  
      console.log(compName+`: Wallet connected with Invalid chain`);

    }else{

        // Fetch the node details
        if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
          displayToastMessage(ERROR_TOAST,'Please connect your wallet to access the USDT details.');
          console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
          saveFormData('usdt_value',0.0);
          saveFormData('usdt_allowance',0.0);
          saveFormData('imUsd_value',0.0);
          saveFormData('imUsd_allowance',0.0);
          return;
        }
        
        var imUSDValues=  await checkIMUSDBalance(matrixPlanInfo?.imManagerAddress,matrixPlanInfo?.imManagerAddress);   
        var imUSDBalance=(imUSDValues[0])?imUSDValues[0]:0;
        var imUSDAllowance=(imUSDValues[1])?imUSDValues[1]:0;
        var usdtValues=  await checkUSDTBalance(matrixPlanInfo?.imManagerAddress,matrixPlanInfo?.imManagerAddress);   
        var usdtBalance=(usdtValues[0])?usdtValues[0]:0;
        var usdtAllowance=(usdtValues[1])?usdtValues[1]:0;
  
        saveFormData('imUsd_value',imUSDBalance);
        saveFormData('imUsd_allowance',imUSDAllowance);
        saveFormData('usdt_value',usdtBalance);
        saveFormData('usdt_allowance',usdtAllowance);
    
        //console.log(compName+`: Wallet connected with IMUSD contract- IMUSD Balance: ${imUSDBalance} Approved amount: ${imUSDAllowance} `);


    }
       

  }
 

  const reload = async (e) => {      
        
    e.preventDefault();    
    clearMessage();
    fetchData();

  }

	

  return (
    <>
        {console.log(compName+': Rendering : ',formData)}
        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

        <BuildAvailabilityCard  walletAddress={matrixPlanInfo?.imManagerAddress} 
                                usdt_value={formData?.usdt_value} 
                                usdt_allowance={formData?.usdt_allowance}
                                imUsd_value={formData?.imUsd_value} 
                                imUsd_allowance={formData?.imUsd_allowance}
                                view={view} reload={reload} />
        
    </>
  );
}


function WalletDataCard({ title, value }) {
	return (
		<Stack spacing={0} p={3}>
			<Typography variant="subtitle2" textTransform="uppercase" color="text.tertiary">
				{title}
			</Typography>
			<Typography color='green' fontSize={25}>{value?.toLocaleString()}</Typography>
			<Typography variant="caption">From the IM-USD Manager Contract</Typography>
		</Stack>
	);
}


function BuildAvailabilityCard({walletAddress, usdt_value, usdt_allowance,
                                  imUsd_value,imUsd_allowance,view ,reload}) {

  const [show, setShow] = useState(view);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);

	return (

    <>

      <Stack direction="row" alignItems="center" justifyContent="space-between">

      {
        (walletAddress) &&
        <>
        <Typography pt={1} variant="subtitle1" fontWeight="500"
              onClick={() => copyToClipboard2(walletAddress)}>
              IM-USD Manager Contract: {maskWalletAddress(walletAddress)} 
        </Typography>


        </>
      }
 

      <MessageDisplay walletAddress={walletAddress} walletInfo={walletInfo}/>

         
     {
        (walletInfo?.validChain) &&

        <>
          <IconButton color="primary" aria-label="reload" size="small" onClick={reload}>
            <RefreshIcon fontSize="inherit" />
          </IconButton>
          <Button size="small" variant="contained" startIcon={<ArrowDropDownIcon />} onClick={()=>setShow(!show)}>
            Check Position 
          </Button>        
        </>
        
      }
      </Stack>

      {
        show && 
        <Grid
            p={1}
            container
            sx={{
              borderRadius: 1, overflow: 'hidden', bgcolor: 'background.paper',
              boxShadow: 26, '--Grid-borderWidth': '1px',
              borderTop: 'var(--Grid-borderWidth) solid',
              borderLeft: 'var(--Grid-borderWidth) solid',
              borderColor: 'border', '& > div': {
                borderRight: 'var(--Grid-borderWidth) solid',
                borderBottom: 'var(--Grid-borderWidth) solid',
                borderColor: 'border',
              },
            }}
          >

          <Grid item xs={12} sm={6} md={6}>
            <WalletDataCard title="USDT Available" value={(usdt_value)?usdt_value:0} />
          </Grid>
          {/* <Grid item xs={12} sm={6} md={6}>
            <WalletDataCard title="USDT Approved" value={(usdt_allowance)?usdt_allowance:0} />
          </Grid> */}
          <Grid item xs={12} sm={6} md={6}>
            <WalletDataCard title="IMUSD Available" value={(imUsd_value)?imUsd_value:0} />
          </Grid>
          {/* <Grid item xs={12} sm={6} md={6}>
            <WalletDataCard title="IMUSD Approved" value={(imUsd_allowance)?imUsd_allowance:0} />
          </Grid> */}

        </Grid>
      }

  </>
	);
}

function MessageDisplay({walletAddress, walletInfo}) {
      
          
      if (!walletAddress) {
        return (
            <Alert severity="warning">		
                <Typography variant="body1" color="text.secondary">
                    Please connect your wallet to see the balance.
                </Typography>
            </Alert>
        );
      } else if (!walletInfo?.validChain) {
          return (
              <Alert severity="warning">		
                  <Typography variant="body1" color="text.secondary">
                      Please connect to a valid chain to see the balance.
                  </Typography>
              </Alert>
          );
      }

    
}



export default IMManagerPosition;
