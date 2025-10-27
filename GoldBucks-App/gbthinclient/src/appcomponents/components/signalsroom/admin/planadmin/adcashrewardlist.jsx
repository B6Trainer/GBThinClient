import React, {useState, useEffect} from 'react';
import {useSelector} from 'react-redux'

import { maskWalletAddress,validateWalletAddress,constructTxnLink } from '@appcomponents/web3/web3util.jsx';
import { copyToClipboard2 } from '@/appcomponents/components/utils/util';

import ActivateNodeModal from '@appcomponents/pages/activatenodemodal';

import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import CardHeader from '@basecomponents/cardHeader';
import DataTable from '@basecomponents/dataTable';
import { Alert } from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';
import PlaylistAddCheckIcon from '@mui/icons-material/PlaylistAddCheck';
import RefreshIcon from '@mui/icons-material/Refresh';

import VisibilityIcon from '@mui/icons-material/Visibility';

import { IconButton, Tooltip } from '@mui/material';
import { CASH_REWARD, mtx_reward_claim_Status_DDOptions, rewards_DDOptions } from '../../matrix/matrixconfig';
import InputDrawDown from '@/utils/elements/InputDrawDown';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import MatrixAdminAPI from '@/appcomponents/components/api/matrixadminapi';
import { ERROR_TOAST, SUCCESS_TOAST, WARNING_TOAST } from '@/appcomponents/components/utils/constants';
import FunctionalUtil from '@/appcomponents/components/utils/FunctionalUtil';
import IMUSDWeb3API from '@/appcomponents/components/web3/api/imusdweb3api';

const compName='AdCashRewardList';
const AdCashRewardList = (props) => {
  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);  

  const pageName="Cash Reward claims List"  
  const displayToastMessage=props.displayToastMessage;

  const {getRewardClaimsList} = MatrixAdminAPI();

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
          filter_status: filterStatus
        }

        const responsedata = await getRewardClaimsList(request);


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

  {
    id: 'approved_by',
    numeric: false,
    disablePadding: false,
    label: 'Approved By',
  },


];  


function DataTableSection(props) {

  const userInfo = useSelector(state => state.userReducer.userSD);
  const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  
  const comRewardsAddress=matrixPlanInfo?.comRewardsAddress;
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const rewardsWalletAddress=matrixPlanInfo?.rewardsWalletAddress;

  const {updRewardClaims,updRewardClaimsList} = MatrixAdminAPI();
  const tableName=props.tableName;
  const tableDescription=props.tableDescription;
  const dataList=props.dataList;
  const displayToastMessage=props.displayToastMessage;
  const selectedStatus=props.selectedStatus;
  const filterByStatus=props.filterByStatus;

  const [selectedItem, setSelectedItem] = useState(null);
  const [displayModel, setDisplayModel] = useState(false);
  const [tableModified, setTableModified] = useState(false);    
  const [rewardClaimsList, setRewardClaimsList] = useState(dataList);

  const {fetchAllowanceAndBalanceData}=FunctionalUtil();
  const {approveAllowance}=IMUSDWeb3API();

  const saveFormData = ( id, name, value) => {

    const existingRecord = rewardClaimsList[id];
    const existingValue=existingRecord[name];
    if(existingValue!== value){            
        console.log(`${compName}: Saving Formdata -- Id:'${id}' Name:'${name}' Value:'${value}' `);
        const updatedRecord = { ...existingRecord, [name]: value , modified:true};
        setRewardClaimsList(prevRewardClaimsList => {
          const updatedList = [...prevRewardClaimsList];
          updatedList[id] = updatedRecord;
          return updatedList;
        });
    }else{
        console.log(`${compName}: No change in Element update- FormData value:'${existingValue}' New Value:'${value}' `);
    }


  };

  const reload = async () => {      
                    
    props.reload();
    setTableModified(false);

  }

  const closeModal = (updated) => {        
    setDisplayModel(false);        
    setSelectedItem(null);      
  };

  const openModal = async (selectedItem) => {        
    setSelectedItem(selectedItem);       
    setDisplayModel(true);        
  }

  const update = async (selectedItem) => {        
      console.log(selectedItem);
  }

  const updateall = async () => {     
    
    if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
      displayToastMessage(ERROR_TOAST,'Please connect your wallet');
      console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
      return;
    }

    if(walletInfo?.walletAddress !== rewardsWalletAddress){
      displayToastMessage(ERROR_TOAST,'Please connect with rewards wallet to perform this action');
      console.error(`${compName}: Please connect with rewards wallet to perform this action: ` + rewardsWalletAddress);
      return;
    }
   


    if(tableModified){

      var dataSet= await fetchAllowanceAndBalanceData(walletInfo?.walletAddress,comRewardsAddress);
      
      var imUSDBalance= (dataSet?.imusd_value)?dataSet?.imusd_value:0.0;
      var imUSDAllowance=(dataSet?.imusd_allowance)?dataSet?.imusd_allowance:0.0;

      var request ={
        email:userInfo?.email,
        reward_id:CASH_REWARD,  
        reward_claim_list: rewardClaimsList
      }

      const responsedata = await updRewardClaimsList(request);

      if( responsedata.responseCode === SUCCESS_CODE){          
        setRewardClaimsList( responsedata.respObject.reward_claim_list);           
    
        var totalApproved =responsedata.respObject.reward_approved_total;


        if(totalApproved > 0){

          
          var approvalWithLevels=totalApproved*2;
          displayToastMessage(SUCCESS_TOAST,
            'Claim Updated Successfully, Proceeding with approval in Metamask for Approved total : '
            +approvalWithLevels);  
          var dataSet= await approveAllowance(comRewardsAddress,approvalWithLevels);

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

        }else{
          displayToastMessage(SUCCESS_TOAST,
            'Updated Claims successfully, Approval skipped as Approved total is '+totalApproved
            +totalApproved); 
        }

        setTableModified(false);

      }
      else{        
        displayToastMessage(ERROR_TOAST,'Update failed.');        
        console.error(`${compName}: Update failed. ` + responsedata.responseMessage);
      }

    }else{
      displayToastMessage(ERROR_TOAST,'No record modified to update.');        
    }
      
  }


  const onDDChangeEvent = (code,value,name,id) => {    
    
    console.log(code,value,name,id);
    saveFormData(id,name,code);
    setTableModified(true);
  };

  const onDDFilterChangeEvent = (code,value,name,id) => {    
    
    console.log(code,value,name,id);
    
    filterByStatus(code);

  };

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
                    
                    Filter by Status
                    <InputDrawDown Name={'status'} DrawDownList={mtx_reward_claim_Status_DDOptions} 
                                OnOptionSelect={onDDFilterChangeEvent} 
                                DefaultValue={selectedStatus}
                                 /> 

                    <Button variant="contained" onClick={reload} 
                              startIcon={<RefreshIcon />}                              
                              >
                          Reload
                      </Button>
                      <Button variant="contained" disabled={!tableModified} 
                              onClick={updateall} 
                              startIcon={<PlaylistAddCheckIcon />}
                              sx={{ 
                                ...(tableModified && {
                                  animation: 'blink 1s infinite',
                                  '@keyframes blink': {
                                    '0%': { opacity: 1 },
                                    '50%': { opacity: 0 },
                                    '100%': { opacity: 1 }
                                  }
                                })
                              }}    
                              >
                          Update All
                      </Button>
                    </Stack>

          </Stack>


      </CardHeader>
      <DataTable
        {...props}
        headCells={getHeadCells}
        rows={rewardClaimsList.slice(0, 27)}
        emptyRowsHeight={{ default: 66.8, dense: 46.8 }}
        render={(row,index) => (
          <TableRow hover tabIndex={-1} key={row.id}>

              <TableCell>
                <Tooltip title={(row?.modified)?"Update":"Updated"} arrow>
                        <IconButton
                            aria-label="edit"
                            color={(row?.modified)?"warning":"info"}
                            size="small"
                            sx={{ fontSize: 2 ,
                              ...(row?.modified && {
                                animation: 'blink 1s infinite',
                                '@keyframes blink': {
                                  '0%': { opacity: 1 },
                                  '50%': { opacity: 0 },
                                  '100%': { opacity: 1 }
                                }
                              })
                            }}                                    
                            onClick={() => update(row)}
                        >
                            <DoneIcon fontSize="medium" />
                        </IconButton>
                </Tooltip>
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
              <InputDrawDown Id={index} Name={'status'} DrawDownList={mtx_reward_claim_Status_DDOptions} 
                                OnOptionSelect={onDDChangeEvent} 
                                DefaultValue={row?.status} /> 
            </TableCell>
            
            <TableCell align="left">{row?.amount}</TableCell>
            <TableCell align="left"><a dangerouslySetInnerHTML={{ __html: constructTxnLink(row.txn_hash) }}/></TableCell>       
                       

            <TableCell align="left">{row?.approved_by}</TableCell>


          </TableRow>
        )}
      />
    </Card>
    

    {displayModel && <ActivateNodeModal closeFunction={closeModal}                                       
                                          selectedItem={selectedItem}         
                                  />}
    </>

  );
}

export default AdCashRewardList;
