import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import { Alert } from '@mui/material';

import MatrixFPAPI from '@/appcomponents/components/api/matrixafpapi';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import { matrixTopUpLevel_DDOptions2 } from '../matrixconfig';
import TxnHashLink from '@/appcomponents/components/utils/TxnHashLink';
import TimeAgo from '@/utils/timeutils/TimeAgo';


const compName='MFPRevenueHistory';
const MFPRevenueHistory = (props) => {

  
  const userInfo = useSelector(state => state.userReducer.userSD)
  const {getSFPRevenue} = MatrixFPAPI();
  const fpNodeId=props.FPNodeId

  const [dataList, setDataList] = useState({ });
  const [fetchStatus, setFetchStatus] = useState(false);


 

  const fetchData = async () => {

        if(!fpNodeId){
          console.error(`${compName}: Unable to fetch details. FP id is invalid ` +fpNodeId);
          return;
        }
        const responsedata = await getSFPRevenue({                                             
                                          fp_id:fpNodeId,
                                          email: userInfo?.email                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
          
          setDataList( responsedata.respObject.revenue_list);   
          setFetchStatus(true);
          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
          setFetchStatus(false);
          //displayToastMessage(ERROR_TOAST,'Unable to fetch details.');
          console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }
   

  }


  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, [fpNodeId]);

  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, []);



  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,dataList)}

        {
          (fetchStatus)?(
            <>
                <DataTableSection dataList={dataList} />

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


function DataTableSection({ dataList, props }) {

  return (

    <>    
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
       
        <TableHead>
          <TableRow>
            
            <TableCell align="center">FP Node Id</TableCell>         
            <TableCell align="center">My Revenue Share</TableCell>
            <TableCell align="center">SFP Revenue Share</TableCell>
            <TableCell align="center">Txn Time</TableCell>   
            <TableCell align="center">Collected Revenue</TableCell>   
            <TableCell align="center">Date</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {dataList.map((row) => (
            <TableRow
              key={row.node_id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >

              <TableCell align='center'>{row.sfp_node_id}</TableCell>
              <TableCell align='center'>{row.mfp_revenue}</TableCell>
              <TableCell align='center'>{row.sfp_revenue}</TableCell>
              <TableCell><TimeAgo inputDate={row.createdDate} /><TxnHashLink txn={row.mfp_txn_hash}/></TableCell>
              <TableCell align='center'>{row.total_revenue}</TableCell>
              <TableCell align='center'>{row.createdDate}</TableCell>                            
 
            </TableRow>
          ))}
        </TableBody>

      </Table>
    </TableContainer>

    </>

  );
}

export default MFPRevenueHistory;
