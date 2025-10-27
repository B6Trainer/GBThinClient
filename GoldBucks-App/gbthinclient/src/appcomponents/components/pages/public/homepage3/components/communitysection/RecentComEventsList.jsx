import { useEffect, useState } from 'react';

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


import { ERROR_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import TxnHashLink from '@/appcomponents/components/utils/TxnHashLink';
import { EMPTY_ADDRESS } from '@/appcomponents/components/web3/web3config';
import PageHeader from '@/components2/pageHeader';
import TimeAgo from '@/utils/timeutils/TimeAgo';
import MergeIcon from '@mui/icons-material/Merge';
import AppPublicAPI from '@/appcomponents/components/api/apppublicapi';


const compName='RecentComEventsList';
const RecentComEventsList = (props) => {
  
  const {getPBPayment} = AppPublicAPI();

  const [comPaymentList, setComPaymentList] = useState({ });
  const [goldBoxPaymentList, setGoldBoxPaymentList] = useState({ });
  const [fetchStatus, setFetchStatus] = useState(false);

  const fetchData = async () => {

        
        var addressValue=EMPTY_ADDRESS;
        const responsedata = await getPBPayment({                                             
                                            wallet_address:addressValue,                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setComPaymentList( responsedata.respObject.payments_list);   
          setGoldBoxPaymentList(responsedata.respObject.gold_box_payments_list);
          setFetchStatus(true);
          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
          setFetchStatus(false);          
          console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }
   

  }

  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, []);

  useEffect(() => {        
    console.log(compName+": Use effect[paymentList] initialising");    
  }, [comPaymentList]);

  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,comPaymentList)}

        {
          (fetchStatus)?(
            <>
                <DataTableSection tableName={`Recent Community Upgrades`} dataList={comPaymentList} />
                <GoldBoxTableSection tableName={`Recent GoldBox Upgrades`}dataList={goldBoxPaymentList} />

            </>
          ):(
            <>
                <Alert severity="info">		
                      No events available to be displayed
                </Alert>  
            </>
          )
      }

       

    </>
  );
}


function DataTableSection({ tableName, dataList, props }) {



  return (

    <>    
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 375 }} size="small" aria-label="a dense table">
        
          <TableHead>
            <TableRow>
              <TableCell align="center">{tableName}</TableCell>
              {/* <TableCell align="center">Node Id</TableCell>
              <TableCell align="center">Slot</TableCell>
              <TableCell align="center">USDT</TableCell> */}
              {/* <TableCell align="center">Wallet</TableCell> */}

            </TableRow>
          </TableHead>

          <TableBody>
            {dataList.map((row) => (
              <TableRow
                key={row.name}
                sx={{ '&:last-child td, &:last-child th': { border: 1 } }}
              >

                    <TableCell>
                    <Stack  direction={'row'} spacing={2} alignContent={'center'}>

                    <span  key={row.name} textAlign="center">
                      <b>{`${row.node_id}`}</b>
                    </span>

                    <span  key={row.name} textAlign="center">
                      <b>{` ${row.txn_type}`}</b>{` upgraded`}          
                    </span>
                    {/* <span  key={row.name} textAlign="center">
                      {` upgraded`}                    
                    </span> */}

                    <TxnHashLink txn={row.txn_hash}/><TimeAgo inputDate={row.createdDate} />

                    </Stack>

                    </TableCell>

                
  
              </TableRow>
            ))}
          </TableBody>

        </Table>
      </TableContainer>
    </>

  );
}

function GoldBoxTableSection({ tableName, dataList, props }) {



  return (

    <>    
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 375 }} size="small" aria-label="a dense table">
        
          <TableHead>
            <TableRow>
              <TableCell align="center">{tableName}</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {dataList.map((row) => (
              <TableRow
                key={row.name}
                sx={{ '&:last-child td, &:last-child th': { border: 1 } }}
              >

                    <TableCell>
                    <Stack  direction={'row'} spacing={2} alignContent={'center'}>

                    <span  key={row.name} textAlign="center">
                      <b>{`${row.gold_box_id}`}</b>
                    </span>

                    <span  key={row.name} textAlign="center">
                      <b>{` ${row.txn_type}`}</b>
                    </span>
                    {/* <span  key={row.name} textAlign="center">
                      {` upgraded`}                    
                    </span> */}

                    <TxnHashLink txn={row.txn_hash}/><TimeAgo inputDate={row.createdDate} />

                    </Stack>

                    </TableCell>

                
  
              </TableRow>
            ))}
          </TableBody>

        </Table>
      </TableContainer>
    </>

  );
}

export default RecentComEventsList;
