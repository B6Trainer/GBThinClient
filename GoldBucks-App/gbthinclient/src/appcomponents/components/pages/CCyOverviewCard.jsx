import React, {useRef, useState, useEffect,forwardRef} from 'react';
import {useSelector} from 'react-redux'


import USDTWeb3API from '@appcomponents/web3/api/usdtweb3api.jsx';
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
import { Alert, Divider, IconButton } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import IMUSDWeb3API from '../web3/api/imusdweb3api';

const compName='CCYOverviewCard';
const CCYOverviewCard = (props) => {

  
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);
  const view = (props?.view)?true:false;
  const allowanceCheckAddress=matrixPlanInfo?.imManagerAddress;
  
  const {approveAllowance : usdtApproval, getBalanceAndAllowance : checkUSDTBalance} = USDTWeb3API();
	const {approveAllowance : imuUSDApproval, getBalanceAndAllowance : checkIMUSDBalance} = IMUSDWeb3API();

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

  useEffect(() => {    
    console.log(compName+"Use effect[allowanceCheckAddress] initialising");   
    fetchData();   
  }, [allowanceCheckAddress]);



  const fetchData = async () => {


		// Check for WalletConnection
		if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
			displayToastMessage(ERROR_TOAST,'Please connect your wallet.');
			console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
			saveFormData('imusd_value',0.0);
			saveFormData('imusd_allowance',0.0);
			saveFormData('imusd_value',0.0);
			saveFormData('imusd_allowance',0.0);
			return;
		}


		if(!walletInfo || !walletInfo?.validChain || !allowanceCheckAddress){
	
		  saveFormData('usdt_value',0.0);
		  saveFormData('usdt_allowance',0.0);
		  saveFormData('imusd_value',0.0);
		  saveFormData('imusd_allowance',0.0);
	  
		  console.log(compName+`: Wallet connected with Invalid chain`);
	
		}else{
	

			
			var imUSDValues=  await checkIMUSDBalance(walletInfo?.walletAddress,allowanceCheckAddress);   
			var imUSDBalance=(imUSDValues[0])?imUSDValues[0]:0;
			var imUSDAllowance=(imUSDValues[1])?imUSDValues[1]:0;
		
			saveFormData('imusd_value',imUSDBalance);
			saveFormData('imusd_allowance',imUSDAllowance);

			var usdtValues=  await checkUSDTBalance(walletInfo?.walletAddress,allowanceCheckAddress);   
			var usdtBalance=(usdtValues[0])?usdtValues[0]:0;
			var usdtAllowance=(usdtValues[1])?usdtValues[1]:0;
		
			saveFormData('usdt_value',usdtBalance);
			saveFormData('usdt_allowance',usdtAllowance);
		
		
			console.log(compName+`: Wallet connected with IMUSD contract- IMUSD Balance: ${imUSDBalance} Approved amount: ${imUSDAllowance} `);
	
	
		}
		   
	
	}
 

  const reload = async (e) => {              
    e.preventDefault();        
    displayToastMessage(null,'');
    fetchData();

  }

	

  return (
    <>
        {console.log(compName+': Rendering : ',formData)}
        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} toastType={'FLAT'}/>

        <BuildCurrencyCard formData={formData} view={view} reload={reload} />
        
    </>
  );
}


function WalletDataCard({ title, balance , allowance }) {
	return (

    <>

      <Stack spacing={1} p={1} direction={'row'}>
        <Typography variant="h5" >
          Currency :
        </Typography>
        <Typography variant="h5" textTransform="uppercase" color={'green'} >
          {title}
        </Typography>
      </Stack>

      <Divider/>

      <Stack spacing={1} p={1} direction={'row'}>
        <Typography variant="subtitle2"  color="text.tertiary">
          Balance:
        </Typography>
        <Typography color='green' >${balance.toLocaleString()}</Typography>
		  </Stack>

      <Stack spacing={1} p={1} direction={'row'}>
        <Typography variant="subtitle2" color="text.tertiary">
          Approved:
        </Typography>
        <Typography color='green' >${allowance.toLocaleString()}</Typography>
		  </Stack>
    
    </>

	);
}


function BuildCurrencyCard(props) {

  const [show, setShow] = useState(true);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const walletAddress=walletInfo?.walletAddress;
  const formData=props.formData;
  const view=props.view;
  const reload=props.reload;

  const usdt_value = (formData?.usdt_value)?formData.usdt_value:0.0;
  const usdt_allowance = (formData?.usdt_allowance)?formData.usdt_allowance:0.0;

  const imusd_value = (formData?.imusd_value)?formData.imusd_value:0.0;
  const imusd_allowance = (formData?.imusd_allowance)?formData.imusd_allowance:0.0;

	return (

    <>

      <Stack direction="row" alignItems="center" justifyContent="space-between">

      {
        (walletAddress) &&
        <>
          <Typography pt={1} variant="subtitle1" fontWeight="500"
                onClick={() => copyToClipboard2(walletAddress)}>
                CCY overview of Wallet: {maskWalletAddress(walletAddress)} 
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
           
          </Button>        
        </>
        
      }

      </Stack>

      {
        show && 
        <>
        <Grid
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
            <WalletDataCard title="USDT" balance={usdt_value} allowance={usdt_allowance}/>
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <WalletDataCard title="IM-USD" balance={imusd_value} allowance={imusd_allowance} />
          </Grid>
          

        </Grid>
        <Typography variant="caption">Data fetched from your connected wallet</Typography>
        </>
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



export default CCYOverviewCard;
