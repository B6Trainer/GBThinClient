import { useEffect, useState } from 'react';

import { copyToClipboard2 } from '@/appcomponents/components/utils/util';
import { constructTxnLink, maskWalletAddress } from '@appcomponents/web3/web3util.jsx';

import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import { Alert, Button, Card } from '@mui/material';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import MatrixPublicAPI from '@/appcomponents/components/api/matrixpublicapi';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import LaunchIcon from '@mui/icons-material/Launch';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { IconButton } from '@mui/material';

import { matrixRewards_DDOptions } from '@/appcomponents/components/signalsroom/matrix/matrixconfig';
import { ERROR_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import TimeAgo from '@/utils/timeutils/TimeAgo';
import TxnHashLink from '@/appcomponents/components/utils/TxnHashLink';


const compName='NodeEarningsList';
const NodeEarningsList = (props) => {

  const pageName="Node Earnings"
  
  const selectedNode = props.selectedNode;
  const {getNodeEarningsList} = MatrixPublicAPI();

  const [dataList, setDataList] = useState({ });
  const [fetchStatus, setFetchStatus] = useState(false);
  const [show, setShow] = useState(false);

  const fetchData = async () => {

        const responsedata = await getNodeEarningsList({                                             
                                            node_id:selectedNode,                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setDataList( responsedata.respObject.node_earnings_list);   
          setFetchStatus(true);
          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
          setFetchStatus(false);
          displayToastMessage(ERROR_TOAST,'Unable to details.');
          console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }
   

  }

  useEffect(() => {    
    
    console.log(compName+": Use effect[selectedNode] initialising");    
    fetchData();

  }, [selectedNode]);

  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, []);

  useEffect(() => {        
    console.log(compName+": Use effect[paymentList] initialising");    
  }, [dataList]);

  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus)}


          <Card className='background-glossy'  >
          <Stack spacing={3}>
            <Typography textAlign="center" variant="h5" color={'text.primary'} component="h6">
                {`Earning Details`} 				
            </Typography>
            {
              (show)?
              <Button size="small" variant="contained" startIcon={<ExpandLessIcon />} onClick={()=>setShow(!show)}/>
              :
              <Button size="small" variant="contained" startIcon={<ExpandMoreIcon />} onClick={()=>setShow(!show)}/>
            }

            {
              (show)&&
              <>
                  {
                    (fetchStatus)?(
                      <>
                          <DataTableSection tableName={pageName} tableDescription={'List of Earnings'}
                            dataList={dataList} />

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
            }
          </Stack>  
          </Card>



       

    </>
  );
}


function DataTableSection({ tableName,tableDescription, dataList, props }) {



  return (

    <>    
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 400 }} size="small" aria-label="a dense table">
       
        <TableHead>
          <TableRow>
            <TableCell>Time</TableCell>
            <TableCell align="center">From Node</TableCell>
            <TableCell align="center">Reward Type</TableCell>
            <TableCell align="center">Reward Amount</TableCell>            
            

          </TableRow>
        </TableHead>

        <TableBody>
          {dataList.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >

              <TableCell><TimeAgo inputDate={row.createdDate} /><TxnHashLink txn={row.txn_hash}/></TableCell>
              <TableCell align="center" >{row?.member_node_id_new}</TableCell>
              <TableCell align="center">
              {matrixRewards_DDOptions.find(option => 
                          option.code === row.rewards_type)?.displayValue}   

              </TableCell>
              <TableCell align="center" >{row?.rewards_amount}</TableCell>
                                  

 
            </TableRow>
          ))}
        </TableBody>

      </Table>
    </TableContainer>

    </>

  );
}

export default NodeEarningsList;
