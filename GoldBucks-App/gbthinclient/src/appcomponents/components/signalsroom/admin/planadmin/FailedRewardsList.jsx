import { useEffect, useState } from 'react';
import {useSelector} from 'react-redux';
import { maskWalletAddress } from '@appcomponents/web3/web3util.jsx';

import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import { Alert, Stack, Typography } from '@mui/material';

import MatrixPublicAPI from '@/appcomponents/components/api/matrixpublicapi';


import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import TxnHashLink from '@/appcomponents/components/utils/TxnHashLink';
import { EMPTY_ADDRESS } from '@/appcomponents/components/web3/web3config';
import PageHeader from '@/components2/pageHeader';
import TimeAgo from '@/utils/timeutils/TimeAgo';
import MergeIcon from '@mui/icons-material/Merge';
import MatrixAdminAPI from '@/appcomponents/components/api/matrixadminapi';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import PageHeaderSection from '@/appcomponents/components/pages/pageheadersection';
import RepeatIcon from '@mui/icons-material/Repeat';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';


const compName='FailedRewardsList';
const FailedRewardsList = (props) => {

  const pageName="Pending Rewards list"
  const userInfo = useSelector(state => state.userReducer.userSD);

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

  
  const {getFailedRewards,retryFailedRewards} = MatrixAdminAPI();

  const [failedRewardsList, setFailedRewardsList] = useState();
  const [fetchStatus, setFetchStatus] = useState(false);

  const [loading, setLoading] = useState(false);

  const fetchData = async () => {

      

        const responsedata = await getFailedRewards({                                             
                                           email:userInfo?.email,                                                     
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setFailedRewardsList( responsedata.respObject.failed_rewards_List);   
          setFetchStatus(true);
          console.log(`${compName}: Pending rewards fetch completed. `,responsedata.respObject);

        }
        else{
          setFetchStatus(false);
          //displayToastMessage(ERROR_TOAST,'Unable to fetch Pending rewards.');
          console.error(`${compName}: Unable to fetch Pending rewards. ` + responsedata.responseMessage);
        }
   

  }

  

  const reprocessRewards = async (rewardId) => {
    
    setLoading(true);
    const responsedata = await retryFailedRewards({                                             
                                      email:userInfo?.email,
                                      reward_id:   rewardId                                                  
                                      });


    if( responsedata.responseCode === SUCCESS_CODE){
      
      displayToastMessage(SUCCESS_TOAST,'Rewards processed successfully.');
      setFailedRewardsList( responsedata.respObject.failed_rewards_List);   
      console.log(`${compName}: Pending rewards fetch completed. `,responsedata.respObject);

    }
    else{
      
      displayToastMessage(ERROR_TOAST,'Unable to process rewards.');
      console.error(`${compName}: Unable to process rewards. ` + responsedata.responseMessage);
    }
    setLoading(false);

}
  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, []);

  useEffect(() => {    
    
    console.log(compName+": Use effect[userInfo] initialising");    
    fetchData();

  }, [userInfo]);

  useEffect(() => {        
    console.log(compName+": Use effect[failedRewardsList] initialising");    
  }, [failedRewardsList]);

  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,failedRewardsList)}

        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
        <PageHeaderSection PageName={pageName}/>

        {
          (fetchStatus)?(
            <>
                <WaitingOverlay loading={loading}>
                      <DataTableSection dataList={failedRewardsList} displayToastMessage={displayToastMessage} 
                          reprocessRewards={reprocessRewards}/>
                </WaitingOverlay>
                
            </>
          ):(
            <>
                <Alert severity="info">		
                      No records available to be displayed
                </Alert>  
            </>
          )
      }

       

    </>
  );
}


function DataTableSection(props) {

    const dataList=props.dataList;
    const reprocessRewards= props.reprocessRewards;




  return (

    <>    
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 375 }} size="small" aria-label="a dense table">
        
          <TableHead>
            <TableRow>
              <TableCell align="center">Action</TableCell>
              <TableCell align="center">User</TableCell>
              <TableCell align="center">Slot Upgrade</TableCell>
              <TableCell align="center">Amount</TableCell>
              <TableCell align="center">Status</TableCell>
              <TableCell align="center">NodeWallet</TableCell>
              <TableCell align="center">Deposit TxnHash</TableCell>
              <TableCell align="center">Rewards TxnHash</TableCell>
              <TableCell align="center">Remarks</TableCell>
              <TableCell align="center">Retry Remarks</TableCell>

            </TableRow>
          </TableHead>

          <TableBody>
            {dataList.map((row) => (
              <TableRow
                key={row.name}
                sx={{ '&:last-child td, &:last-child th': { border: 1 } }}
              >
                {
                  (row.status === 'CMP')?
                  (
                    <>
                      <TableCell align="center">-</TableCell>
                    </>
                  )
                  :
                  (
                    <>
                      <TableCell align="center"><RepeatIcon onClick={()=>reprocessRewards(row.id)} /></TableCell>
                    </>
                  )
                }

                <TableCell align="center">{row.created_by}</TableCell>
                <TableCell align="center">{row.gb_package}</TableCell>
                <TableCell align="center">{row.amount}</TableCell>
                <TableCell align="center">{row.status}</TableCell>
                <TableCell align="center">{maskWalletAddress(row.paid_from_wallet)}</TableCell>
                <TableCell align="center">{row.deposit_txn_hash}</TableCell>
                <TableCell align="center">{row.rewards_txn_hash}</TableCell>
                <TableCell align="center">{row.remarks}</TableCell>
                <TableCell align="center">{row.retry_message}</TableCell>
              
              </TableRow>
            ))}
          </TableBody>

        </Table>
      </TableContainer>
    </>

  );
}

export default FailedRewardsList;
