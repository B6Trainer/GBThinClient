import React, { useEffect, useState ,useRef} from 'react';
import {useDispatch,useSelector} from 'react-redux';

import { maskWalletAddress } from './web3util';
import { copyToClipboard2 } from '../utils/util';

import Chart from 'react-apexcharts';
import getDefaultChartsColors from '@helpers/getDefaultChartsColors';

import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Alert, Icon, IconButton } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import FunctionalUtil from '../utils/FunctionalUtil';
import LoadingOverlay from '@/utils/elements/LoadingOverlay';

const compName='RewardApprovalStatus';
const RewardApprovalStatus = () => {

  
  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);    
  const comRewardsAddress=matrixPlanInfo?.comRewardsAddress;
  const rewardsWalletAddress=matrixPlanInfo?.rewardsWalletAddress;

  const [web3ReqProcessing, setWeb3ReqProcessing] = useState(false);
  const {fetchAllowanceAndBalanceData}=FunctionalUtil();  
 
  const [formData, setFormData] = useState({ });
  const saveFormData = ( name, value) => {
    console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };

  const [imUSDBalance, setIMUSDBalance] = useState(0.0);
  const [imUSDAllowance, setIMUSDAllowance] = useState(0.0);

  const fetchData = async () => {       


    if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
      //displayToastMessage(ERROR_TOAST,'Please connect your wallet');
      console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
      return;
    }
  
    
    var dataSet= await fetchAllowanceAndBalanceData(rewardsWalletAddress,comRewardsAddress);
    var imUSDBalance= (dataSet?.imusd_value)?dataSet?.imusd_value:0.0;
    var imUSDAllowance=(dataSet?.imusd_allowance)?dataSet?.imusd_allowance:0.0;
    setIMUSDBalance(imUSDBalance);
    setIMUSDAllowance(imUSDAllowance);
    
  }

  const reload = async (e) => {              

    fetchData();

  }

  
  useEffect(() => {    
    console.log(compName+": Use effect[] initialising");         
    
    fetchData();
 
  }, []);

  useEffect(() => {    
    console.log(compName+": Use effect[walletInfo] initialising");         
    
    fetchData();
 
  }, [walletInfo]);

  return (
    <>

      <LoadingOverlay loading={web3ReqProcessing}>

      <Grid container
        sx={{
          borderRadius: 1,
          overflow: 'hidden',
          bgcolor: 'background.paper',
          boxShadow: 26,
          '--Grid-borderWidth': '1px',
          borderTop: 'var(--Grid-borderWidth) solid',
          borderLeft: 'var(--Grid-borderWidth) solid',
          borderColor: 'border',
          '& > div': {
            
            borderBottom: 'var(--Grid-borderWidth) solid',
            borderColor: 'border',
          },
        }}
      >



        <Stack p={1} direction="row" alignItems="center" width='100%' justifyContent="space-between">
          <Typography variant="subtitle1" fontSize={30}>
                    Rewards Management Section                                 
          </Typography>
        </Stack >
        <Stack p={1} direction="column" alignItems="center" justifyContent="space-between">
        <Typography variant="h5" textTransform="uppercase"  color={'success.main'}>
                    {'Rewards Approving contract status'}
                  </Typography>

        <Stack p={1}  spacing={3} alignItems="left" >
          
            <Grid container width="100%"
              sx={{							
                borderRadius: 1,
                overflow: 'hidden',
                bgcolor: 'background.paper',
                boxShadow: 26,
                '--Grid-borderWidth': '1px',
                borderTop: 'var(--Grid-borderWidth) solid',
                borderLeft: 'var(--Grid-borderWidth) solid',
                borderRight: 'var(--Grid-borderWidth) solid',
                borderColor: 'border',
                '& > div': {
                  
                  borderBottom: 'var(--Grid-borderWidth) solid',
                  borderColor: 'border',
                },
              }}
            >

              <Stack p={1} direction="row" spacing={3} alignItems="center" >
                <Icon sx={{ fontSize: 30, }} color="disabled"/>
                <span>
                  <Typography variant="h5" textTransform="uppercase">
                    {'IM-USD Balance'}
                  </Typography>
                  {
                    <Typography fontSize={15}>{imUSDBalance}</Typography>
                  }
                </span>

                <Icon sx={{ fontSize: 30, }} color="disabled"/>
                <span>
                  <Typography variant="h5" textTransform="uppercase">
                    {'IM-USD Approved'}
                  </Typography>
                  {
                    <Typography fontSize={15}>{imUSDAllowance}</Typography>
                  }
                </span>
              </Stack>




            </Grid>
          
        </Stack>
      </Stack >

      </Grid>
      </LoadingOverlay>



    </>
  );
}






export default RewardApprovalStatus;
