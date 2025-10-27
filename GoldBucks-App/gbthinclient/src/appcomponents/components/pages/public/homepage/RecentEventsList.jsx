import { useEffect, useState } from 'react';

import { copyToClipboard2 } from '@/appcomponents/components/utils/util';
import { constructTxnLink, maskWalletAddress } from '@appcomponents/web3/web3util.jsx';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

import { Alert } from '@mui/material';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import MatrixPublicAPI from '@/appcomponents/components/api/matrixpublicapi';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

import { IconButton } from '@mui/material';

import { EMPTY_ADDRESS } from '@/appcomponents/components/web3/web3config';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import { ERROR_TOAST } from '@/appcomponents/components/utils/constants';


const compName='RecentEventsList';
const RecentEventsList = (props) => {

  const pageName="Recent Events"
  
  const {getPBPayment} = MatrixPublicAPI();

  const [paymentList, setPaymentList] = useState({ });
  const [fetchStatus, setFetchStatus] = useState(false);

  const fetchData = async () => {

        
        var addressValue=EMPTY_ADDRESS;
        const responsedata = await getPBPayment({                                             
                                            wallet_address:addressValue,                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setPaymentList( responsedata.respObject.payments_list);   
          setFetchStatus(true);
          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
          setFetchStatus(false);
          displayToastMessage(ERROR_TOAST,'Unable to fetch Payment details.');
          console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }
   

  }

  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, []);

  useEffect(() => {        
    console.log(compName+": Use effect[paymentList] initialising");    
  }, [paymentList]);

  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,paymentList)}

        {
          (fetchStatus)?(
            <>
                <DataTableSection tableName={pageName} tableDescription={'List of Direct Referrals'}
                   dataList={paymentList} />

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


function DataTableSection({ tableName,tableDescription, dataList, props }) {



  return (

    <>    
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
       
        <TableHead>
          <TableRow>
            <TableCell>Recent Community Events</TableCell>
            <TableCell align="center">Node Id</TableCell>
            <TableCell align="center">Slot</TableCell>
            <TableCell align="center">Wallet</TableCell>
            <TableCell align="center">Txn Hash</TableCell>
            <TableCell align="center">USDT Amount</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {dataList.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >

              <TableCell>{row.createdDate}</TableCell>
              <TableCell>{row.node_id}</TableCell>
              <TableCell align="left">{row?.txn_type}</TableCell>

              <TableCell onClick={() => copyToClipboard2(row?.node_wallet_address)} >           
                <Stack direction="row">
                  <IconButton size="small" title='copy'>                    
                      <Typography ml={1} textAlign="center" color='primary' variant="body1">
                        {maskWalletAddress(row?.node_wallet_address)}
                      </Typography>
                      <ContentCopyIcon fontSize='small' color="info"/>
                  </IconButton>                    
                </Stack>  
              </TableCell>
              
              <TableCell align="left"><a dangerouslySetInnerHTML={{ __html: constructTxnLink(row.txn_hash) }}/></TableCell>
       
              

              <TableCell align="left">{row?.amount}</TableCell>

 
            </TableRow>
          ))}
        </TableBody>

      </Table>
    </TableContainer>

    </>

  );
}

export default RecentEventsList;
