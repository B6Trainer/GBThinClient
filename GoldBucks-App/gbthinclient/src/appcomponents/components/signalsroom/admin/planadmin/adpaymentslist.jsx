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

import VisibilityIcon from '@mui/icons-material/Visibility';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { IconButton, Tooltip } from '@mui/material';
import { matrixPaymentStatus_DDOptions } from '../../matrix/matrixconfig';

const compName='AdPaymentsList';
const AdPaymentsList = (props) => {
  const userInfo = useSelector(state => state.userReducer.userSD)
  const email=userInfo?.email;
  const pageName="Payments List"
  const listName="End of Payments made"
  const searchValue = (props.searchValue)?props.searchValue: 'All';



  const displayList = (props.paymentsList && props.paymentsList.length > 0)?props.paymentsList:{};
  const fetchStatus = (props.paymentsList  && props.paymentsList.length > 0)?true:false;
  //setFetchStatus(status);

  const [selectedItem, setSelectedItem] = useState(null);
  const [displayModel, setDisplayModel] = useState(false);
  const closeModal = (updated) => {
    
    setDisplayModel(false);
    clearMessage();
    setSelectedItem(null);  

  };

  const openModal = async (selectedItem) => {
    
    setSelectedItem(selectedItem);       
    setDisplayModel(true);
    
  }


  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,displayList)}

        {
          (fetchStatus)?(
            <>
                <DataTableSection tableName={pageName} tableDescription={'List of Direct Referrals'}
                   dataList={displayList} />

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

       
        
        {displayModel && <ActivateNodeModal closeFunction={closeModal} 
                                    userEmail={userInfo?.email}
                                    selectedItem={selectedItem}
                                    />}

    </>
  );
}

const getHeadCells = [
  {
    id: 'req_id',
    numeric: false,
    disablePadding: false,
    label: 'Req Id',
  },
  {
    id: 'status',
    numeric: false,
    disablePadding: false,
    label: 'Status',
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
    id: 'txn_type',
    numeric: false,
    disablePadding: false,
    label: 'TXN Type',
  },
  {
    id: 'node_wallet_address	',
    numeric: false,
    disablePadding: false,
    label: 'Node Wallet Address	',
  },
  {
    id: 'txn_hash',
    numeric: false,
    disablePadding: false,
    label: 'TXN Hash',
  },
  {
    id: 'remarks',
    numeric: false,
    disablePadding: false,
    label: 'Remarks',
  },
  {
    id: 'amount',
    numeric: false,
    disablePadding: false,
    label: 'Amount',
  },

  {
    id: 'paid_from',
    numeric: false,
    disablePadding: false,
    label: 'Paid From Wallet',
  },

];  


function DataTableSection({ tableName,tableDescription, dataList, props }) {

  const [selectedItem, setSelectedItem] = useState(null);
  const [displayModel, setDisplayModel] = useState(false);
  
  const closeModal = (updated) => {        
    setDisplayModel(false);        
    setSelectedItem(null);      
  };

  const openModal = async (selectedItem) => {        
    setSelectedItem(selectedItem);       
    setDisplayModel(true);        
  }


  return (

    <>    
    <Card component="section" type="section">
      <CardHeader
        title={`${tableName}`}
        subtitle={`${tableDescription}`}>

      </CardHeader>
      <DataTable
        {...props}
        headCells={getHeadCells}
        rows={dataList}
        emptyRowsHeight={{ default: 66.8, dense: 46.8 }}
        render={(row) => (
          <TableRow hover tabIndex={-1} key={row.id}>

            <TableCell align="left">{row?.id}</TableCell>
            <TableCell>
                          {matrixPaymentStatus_DDOptions.find(option => option.code === row?.status)?.displayValue}
                      </TableCell>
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

            <TableCell align="left">{row?.txn_type}</TableCell>

            <TableCell onClick={() => copyToClipboard2(row?.node_wallet_address)} >           
              <Stack direction="row">
                <IconButton size="small" title='copy'>                    
                    <Typography ml={1} textAlign="center" color='primary' variant="body2">
                      {maskWalletAddress(row?.node_wallet_address)}
                    </Typography>
                    <ContentCopyIcon fontSize='small' color="info"/>
                </IconButton>                    
              </Stack>  
            </TableCell>
            
            <TableCell align="left"><a dangerouslySetInnerHTML={{ __html: constructTxnLink(row.txn_hash) }}/></TableCell>
       
            
            <TableCell align="left">{row?.remarks}</TableCell>
            <TableCell align="left">{row?.amount}</TableCell>

            

            <TableCell onClick={() => copyToClipboard2(row?.paid_from_wallet)} >           
              <Stack direction="row">
                <IconButton size="small" title='copy'>                    
                    <Typography ml={1} textAlign="center" color='primary' variant="body2">
                      {maskWalletAddress(row?.paid_from_wallet)}
                    </Typography>
                    <ContentCopyIcon fontSize='small' color="info"/>
                </IconButton>                    
              </Stack>  
            </TableCell>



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

export default AdPaymentsList;
