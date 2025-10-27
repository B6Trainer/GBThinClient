import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import { Alert, IconButton, Typography } from '@mui/material';

import MatrixFPAPI from '@/appcomponents/components/api/matrixafpapi';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import { copyToClipboard2 } from '@/appcomponents/components/utils/util';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { maskWalletAddress } from '@/appcomponents/components/web3/web3util';
import WalletDetailsPopup from '../walletdetailspopup';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import WalletDetails from '../../wallet/walletdetails';

const compName='SFPNodesList';
const SFPNodesList = (props) => {

  
  const userInfo = useSelector(state => state.userReducer.userSD)
  const {getSFPNodes} = MatrixFPAPI();
  const fpNodeId=props.FPNodeId

  const [dataList, setDataList] = useState({ });
  const [fetchStatus, setFetchStatus] = useState(false);

  const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
	const displayToastMessage = (variant, message) => {
	  setVariant(variant);
	  setToastMessage(message);
	  setToggleMessage(!toggleMessage);
	};
 

  const fetchData = async () => {

        if(!fpNodeId){
          console.error(`${compName}: Unable to fetch details. FP id is invalid ` +fpNodeId);
          return;
        }

        const responsedata = await getSFPNodes({                                             
                                                  fp_id:fpNodeId,
                                                  email: userInfo?.email                                                      
                                                  });


        if( responsedata.responseCode === SUCCESS_CODE){
          
          setDataList( responsedata.respObject.fp_nodes_list);   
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

  }, [fpNodeId]);

  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, []);



  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,dataList)}
        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} />
        {
          (fetchStatus)?(
            <>
                <DataTableSection dataList={dataList} displayToastMessage={displayToastMessage} />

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


function DataTableSection({ dataList, displayToastMessage }) {

  const [openWallet, setOpenWallet] = useState(false); 
  const [wallet, setWallet] = useState(false); 
  const openWalletModal = async (walletAddress) => {    
      setWallet(walletAddress);              
      setOpenWallet(true);
  }

  const closeWalletModal = async () => {                   
      setOpenWallet(false);
      setWallet(undefined);  
  }

  return (

    <>    
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
       
        <TableHead>
          <TableRow>
            
            <TableCell align="center">Node Id</TableCell>
            {/* <TableCell align="center">Upgrade level</TableCell>             */}
            <TableCell align="center">Node Name</TableCell>
            <TableCell align="center">Joined Date</TableCell>
            <TableCell align="center">Revenue Wallet</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {dataList.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >

              <TableCell align='center'>{row.node_id}</TableCell>
              {/* <TableCell align="center">                  
                    {matrixTopUpLevel_DDOptions2.find(option => 
                          option.code === row.topup_level)?.displayValue}                
                </TableCell> */}
              <TableCell align='center'>{row.name}</TableCell>
              <TableCell align='center'>{row.createdDate}</TableCell>
              <TableCell align='center'>
                <IconButton size="small" onClick={()=>openWalletModal(row.revenue_wallet_address)}>
												<AccountBalanceWalletIcon fontSize='small' color="info"/>					
												<Typography textAlign="center" variant="h5" component="h6">
													{maskWalletAddress(row.revenue_wallet_address)} 				
												</Typography>
								</IconButton> 

              </TableCell>
 
            </TableRow>
          ))}
        </TableBody>

      </Table>
    </TableContainer>

    {/* {openWallet && <WalletDetailsPopup closePopup={closeWalletModal} 
                                    walletAddress={wallet}                                   
                                    displayToastMessage={displayToastMessage}
                                    />} */}

    {openWallet && <WalletDetails walletAddress={wallet} simplebalance={true}
							                    displayToastMessage={displayToastMessage}/>	}

    </>

  );
}

export default SFPNodesList;
