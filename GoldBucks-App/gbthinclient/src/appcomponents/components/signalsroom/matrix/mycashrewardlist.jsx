import React, {useState, useEffect} from 'react';
import {useSelector} from 'react-redux'

import { maskWalletAddress,validateWalletAddress,constructTxnLink } from '@appcomponents/web3/web3util.jsx';

import ActivateNodeModal from '@appcomponents/pages/activatenodemodal';

import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';


import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import CardHeader from '@basecomponents/cardHeader';
import DataTable from '@basecomponents/dataTable';
import { Alert } from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';
import PlaylistAddCheckIcon from '@mui/icons-material/PlaylistAddCheck';
import RefreshIcon from '@mui/icons-material/Refresh';
import RedeemIcon from '@mui/icons-material/Redeem';
import VisibilityIcon from '@mui/icons-material/Visibility';

import { IconButton, Tooltip } from '@mui/material';
//import { CASH_REWARD, mtx_reward_claim_Status_DDOptions, rewards_DDOptions } from '../../matrix/matrixconfig';
import InputDrawDown from '@/utils/elements/InputDrawDown';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';

import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants';
import { CASH_REWARD, mtx_reward_claim_Status_DDOptions, rewards_DDOptions } from './matrixconfig';
import MatrixAPI from '@/appcomponents/components/api/matrixapi';
import { EMPTY_ADDRESS } from '../../web3/web3config';
import ComRewardsWeb3API from '../../web3/api/comrewardsweb3api';
import RedeemReward from './redeemreward';

const compName='MyCashRewardList';
const MyCashRewardList = (props) => {
  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);  

  const pageName="Cash Reward claims List"  
  const displayToastMessage=props.displayToastMessage;

  const {getClaimRewardsList} = MatrixAPI();

  const [fetchStatus, setFetchStatus] = useState(false);    
  const [rewardClaimsList, setRewardClaimsList] = useState({});
  const [selectedStatus, setSelectedStatus] = useState('P');

  const fetchData = async (filterStatus) => {

    setFetchStatus(false);
    if(userInfo?.email !=null){

        // Fetch the node details
        if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
            displayToastMessage(ERROR_TOAST,'Please connect your wallet to access the Node details.');
            console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
            setFetchStatus(false);
            return;
        }
        filterStatus =(filterStatus)?filterStatus:'P';                
        var request ={
          email:userInfo?.email,
          reward_id:CASH_REWARD,
          //filter_status:filterStatus,
          wallet_address:walletInfo?.walletAddress
        }

        const responsedata = await getClaimRewardsList(request);


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setRewardClaimsList( responsedata.respObject.reward_claim_list);   
          setFetchStatus(true);
          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
          
          displayToastMessage(ERROR_TOAST,'Unable to fetch details.');
          setFetchStatus(false);
          console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }
  

    }else{
        displayToastMessage(ERROR_TOAST,'Unable to fetch details. User is not logged in');        
        console.error(`${compName}: Unable to fetch details. User is not logged in `);
    }
   

  }

  const reload = async () => {      
             
    displayToastMessage(null,null);    
    fetchData();

  }

  const filterByStatus = async (filterStatus) => {      
             
    setSelectedStatus(filterStatus);
    displayToastMessage(null,null);    
    fetchData(filterStatus);

  }


  useEffect(() => {        
    console.log(compName+": Use effect[] initialising");    
    fetchData();
  }, []);


  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,rewardClaimsList)}

        {
          (fetchStatus)?(
            <>
                <DataTableSection tableName={pageName} tableDescription={'List of Cash Reward Claims'}
                   dataList={rewardClaimsList} displayToastMessage={props.displayToastMessage} 
                   reload={reload} fetchData={fetchData} selectedStatus={selectedStatus}
                   filterByStatus={filterByStatus}/>

            </>
          ):(
            <>
                <Alert severity="info">		
                  {/* ["error","info","success","warning"]*/}
                      No records available to be displayed
                </Alert>  
            </>
          )
      }


    </>
  );
}

const getHeadCells = [
  {
    id: 'action',
    numeric: false,
    disablePadding: false,
    label: 'Action',
  },
  {
    id: 'req_id',
    numeric: false,
    disablePadding: false,
    label: 'Req Id',
  },
  {
    id: 'createdDate',
    numeric: false,
    disablePadding: false,
    label: 'Date and Time',
  },
  {
    id: 'node_id',
    numeric: false,
    disablePadding: false,
    label: 'Node Id',
  },
  {
    id: 'status',
    numeric: false,
    disablePadding: false,
    label: 'Status',
  },

  {
    id: 'amount',
    numeric: false,
    disablePadding: false,
    label: 'Amount',
  },

  {
    id: 'txn_hash',
    numeric: false,
    disablePadding: false,
    label: 'TXN Hash',
  },


];  


function DataTableSection(props) {

  const userInfo = useSelector(state => state.userReducer.userSD);
  const {redeemReward} = MatrixAPI();
  const tableName=props.tableName;
  const tableDescription=props.tableDescription;
  const dataList=props.dataList;
  const displayToastMessage=props.displayToastMessage;
  

  const [selectedItem, setSelectedItem] = useState(null);
  const [displayModel, setDisplayModel] = useState(false);
  const [displayRRModel, setDisplayRRModel] = useState(false);
  //const [tableModified, setTableModified] = useState(false);    
  const [rewardClaimsList, setRewardClaimsList] = useState(dataList);

  const {redeemCashReward}=ComRewardsWeb3API();

  // const saveFormData = ( id, name, value) => {

  //   const existingRecord = rewardClaimsList[id];
  //   const existingValue=existingRecord[name];
  //   if(existingValue!== value){            
  //       console.log(`${compName}: Saving Formdata -- Id:'${id}' Name:'${name}' Value:'${value}' `);
  //       const updatedRecord = { ...existingRecord, [name]: value , modified:true};
  //       setRewardClaimsList(prevRewardClaimsList => {
  //         const updatedList = [...prevRewardClaimsList];
  //         updatedList[id] = updatedRecord;
  //         return updatedList;
  //       });
  //   }else{
  //       console.log(`${compName}: No change in Element update- FormData value:'${existingValue}' New Value:'${value}' `);
  //   }


  // };

  const reload = async () => {      
                    
    props.reload();
    //setTableModified(false);

  }

  const closeModal = (updated) => {        
    setDisplayModel(false);    
    setDisplayRRModel(false);        
    setSelectedItem(null);      
  };

  const openModal = async (selectedItem) => {        
    setSelectedItem(selectedItem);       
    setDisplayModel(true);        
  }

  const openRRModal = async (selectedItem) => {        
    setSelectedItem(selectedItem);       
    setDisplayRRModel(true);        
  }

  const redeem = async (selectedItem) => {        

    console.log(selectedItem);

      var txnResult= redeemWeb3Reward(selectedItem);
      selectedItem.txn_hash=EMPTY_ADDRESS;
      var request ={
        email:userInfo?.email,
        reward_id:CASH_REWARD,  
        reward_claim: selectedItem        
      }

      const responsedata = await redeemReward(request);

      if( responsedata.responseCode === SUCCESS_CODE){
          
        setRewardClaimsList( responsedata.respObject.reward_claim_list);           
        displayToastMessage(SUCCESS_TOAST,'Updated successfully.');        
        console.log(`${compName}: Updated successfully `,responsedata.respObject);

      }
      else{
        
        displayToastMessage(ERROR_TOAST,'Update failed.');        
        console.error(`${compName}: Update failed. ` + responsedata.responseMessage);

      }

      
  }

  const redeemWeb3Reward = async (selectedItem) => {     
  

    var dataSet= await redeemCashReward(comRewardsAddress,approvalWithLevels);

          if( dataSet.responseCode === SUCCESS_CODE){  
  
  
            if(approvalWithLevels>imUSDBalance){
              displayToastMessage(WARNING_TOAST,
                'Updated and Approved successfully, However the balance is low in the Rewards Wallet. Approved total:'
                +approvalWithLevels);    
              console.log(`${compName}: Updated successfully, However the balance is low in the Rewards Wallet. Approved total: `,
                            approvalWithLevels,imUSDBalance,responsedata.respObject);
            }else{
              displayToastMessage(SUCCESS_TOAST,'Updated and Approved successfully. Approved total : '+approvalWithLevels);  
              console.log(`${compName}: Updated successfully `,responsedata.respObject);  
            }
          }
          else{        
            displayToastMessage(ERROR_TOAST,'Web3 approval failed. Please toggle to retry.');        
            console.error(`${compName}: Web3 approval failed. ` + responsedata.responseMessage);
          }
  }
 


  return (

    <>    
    {console.log(`${compName}: Rendering ... `,rewardClaimsList)}
    <Card component="section" type="section">
      <CardHeader
        title={`${tableName}`}
        subtitle={`${tableDescription}`}>
          <Stack my={2} direction={{ xs: 'column', sm: 'row' }}
                  spacing={2} alignItems="center" justifyContent="space-between">

                    <Stack direction="row" alignItems="center" spacing={6}>
                  

                    <Button variant="contained" onClick={reload} 
                              startIcon={<RefreshIcon />}                              
                              >
                          Reload
                    </Button>

                    </Stack>

          </Stack>


      </CardHeader>
      <DataTable
        {...props}
        headCells={getHeadCells}
        rows={rewardClaimsList}
        emptyRowsHeight={{ default: 66.8, dense: 46.8 }}
        render={(row,index) => (
          <TableRow hover tabIndex={-1} key={row.id}>

            <TableCell align="left">
                  {renderComponent(openRRModal,row)}    
            </TableCell>

            <TableCell align="left">{row?.id}</TableCell>
            <TableCell>{row.createdDate}</TableCell>
            <TableCell onClick={() => openModal(row.node_id)} >           
              <Stack direction="row">
                <IconButton size="small" title='View'>
                    <VisibilityIcon fontSize='small' color="info"/>
                    <Typography ml={1} textAlign="center" color='primary' variant="body2">
                      { row.node_id}</Typography>
                </IconButton>                    
              </Stack>  
            </TableCell>
            
            <TableCell align="left">            
              {mtx_reward_claim_Status_DDOptions.find(option => option.code === row?.status)?.displayValue}
            </TableCell>
            
            <TableCell align="left">{row?.amount}</TableCell>
            <TableCell align="left"><a dangerouslySetInnerHTML={{ __html: constructTxnLink(row.txn_hash) }}/></TableCell>       
            


          </TableRow>
        )}
      />
    </Card>
    

    {displayModel && <ActivateNodeModal closeFunction={closeModal}                                       
                                          selectedItem={selectedItem}         
                                  />}

    {displayRRModel && <RedeemReward closeFunction={closeModal}                                       
                                          selectedItem={selectedItem}         
                                  />}
    </>

  );
}

// Function to render the reward list component
const renderComponent = (redeemReward,row) => {
  
  if (row?.status === 'AP' ||
      row?.status === 'CM'
  ) {
    return (
      <>
          <Tooltip title={"Redeem your Reward"} arrow>
              <IconButton
                  aria-label="edit" color={"info"} size="small"
                  sx={{ fontSize: 2 ,
                    ...({
                      animation: 'blink 1s infinite',
                      '@keyframes blink': {
                        '0%': { opacity: 1 },
                        '50%': { opacity: 0 },
                        '100%': { opacity: 1 }
                      }
                    })
                  }}                                    
                  onClick={() => redeemReward(row)}
              >
                  <RedeemIcon fontSize="medium" />
              </IconButton>
          </Tooltip>
      </>
    );
  } else {
    return (
        <>

            <IconButton aria-label="edit" disabled  size="small"
                sx={{ fontSize: 2 
                }}                
            >
                <RedeemIcon fontSize="medium" />
            </IconButton>

        </>
    );
  }
};

export default MyCashRewardList;
