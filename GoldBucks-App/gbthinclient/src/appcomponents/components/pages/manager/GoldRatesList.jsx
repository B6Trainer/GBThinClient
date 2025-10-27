import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import { Alert, Box, Button, Card, Stack, Typography } from '@mui/material';



import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import PageHeaderSection from '@/appcomponents/components/pages/pageheadersection';
import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import { Add } from '@mui/icons-material';
import RefreshIcon from '@mui/icons-material/Refresh';
import ManagerAPI from '../../api/mangerapi';
import AddGoldRatePopup from './addgoldratepopup';


const compName='GoldRatesList';
const GoldRatesList = (props) => {

  const pageName="Gold Rates"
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

  const clearMessage = () => {
	  displayToastMessage(null,null);	  
	};
  
  const [openRateModal, setOpenRateModal] = useState(false); 
  const {fetchGoldRateList,pauseGoldRate} = ManagerAPI();

  const [goldRatesList, setGoldRatesList] = useState();
  const [goldRate, setGoldRate] = useState();
  const [fetchStatus, setFetchStatus] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pauseRate, setPauseRate] = useState(false);
  

  const fetchData = async () => {

        const responsedata = await fetchGoldRateList({                                             
                                           email:userInfo?.email,                                                     
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          //setBGColor((responsedata.respObject.gold_rate?.status === 'A')?'green':'brown');
          setGoldRatesList( responsedata.respObject.gold_rates_list);           
          setGoldRate(responsedata.respObject.gold_rate);  
          setFetchStatus(true);
          
          console.log(`${compName}: Gold Rates fetch completed. `,responsedata.respObject);

        }
        else{
          setFetchStatus(false);
          displayToastMessage(ERROR_TOAST,'Unable to fetch Gold Rates.');
          console.error(`${compName}: Unable to fetch Gold Rates. ` + responsedata.responseMessage);
        }
   

  }

  

  const pauseRateAction = async (pauseGoldRateAction) => {
    
    setLoading(true);
    setPauseRate(pauseGoldRateAction); // Toggle the value

    const responsedata = await pauseGoldRate({                                             
                                      email:userInfo?.email,
                                      rate_pause: pauseGoldRateAction                                                  
                                      });


    if( responsedata.responseCode === SUCCESS_CODE){
      
      displayToastMessage(SUCCESS_TOAST,'Request processed successfully.');
      setGoldRate(responsedata.respObject.gold_rate);    
      
      console.log(`${compName}: Pause/Unpause request completed. `,responsedata.respObject);

    }
    else{
      
      displayToastMessage(ERROR_TOAST,'Unable process request.');
      console.error(`${compName}: Unable to process request. ` + responsedata.responseMessage);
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
    console.log(compName+": Use effect[goldRatesList] initialising");    
  }, [goldRatesList]);


  const reload = async () => {
    clearMessage(); 
    fetchData();         
  };

  const openAddRateModal = async () => {   		
        setOpenRateModal(true);
  }
  
  const closePopup = async (response) => {           		
    setOpenRateModal(false);		
    fetchData();     
  }

  const bgColor=(goldRate?.status === 'A')?'green':'brown';
  
  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,goldRatesList)}

        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
        <PageHeaderSection PageName={pageName}/>

        <Stack my={5} direction={{ xs: 'row', sm: 'row' }}
            spacing={1} alignItems="center" justifyContent="space-between">

                    <Stack direction="row" alignItems="center" spacing={2}>                    
                        
                        <Button variant="contained" onClick={() => openAddRateModal()} startIcon={<Add/>}>
													Add New Rate
												</Button>
                        <Button variant="contained" onClick={reload} startIcon={<RefreshIcon />}>
                                Refresh
                        </Button>
                    </Stack>                   

        </Stack>
        {
          (fetchStatus)?(
            <>
                <WaitingOverlay loading={loading}>
                <Stack direction="column" alignItems="left" spacing={2} >     
                  <Typography id="transition-modal-title" variant="h3" component="h3" >
                      {`Current Rate`}
                  </Typography>

                  <Box 
                  				width="100%"							
                          borderRadius={5}
                          display="grid"
                          justifyContent="center"
                          alignItems="center"
                          component={Card}
                          
                  >
                    {
                      (goldRate)?
                      (
                        <>
                          <Stack direction="column" alignItems="left" spacing={2} marginBottom={2}> 
                            <Typography variant="h3" fontWeight="bold" color={bgColor}>
                            {`Gold Rate / gm : ${goldRate?.gold_rate}`}
                            </Typography>
                            <Typography variant="h3" fontWeight="bold" color={bgColor}>
                            {`Gold Rate / tOz: ${goldRate?.gold_ounce_rate} `}
                            </Typography>

                            <Typography variant="h5" fontWeight="bold" color={bgColor}>
                            {`Date : ${goldRate?.rate_date}`}
                            
                            <Typography variant="h6" fontWeight="bold" color={bgColor}>
                            {`Status : ${goldRate?.status}`}
                            </Typography>

                            <br/>
                            <Typography variant="h6">
                            {`Rate Id : ${goldRate?.rate_id}`}
                            </Typography>
                            <Typography variant="h6">
                            {`Added by : ${goldRate?.created_by}`}
                            </Typography>


                            </Typography>

                          </Stack>


                          {
                              (goldRate?.status === 'A')?
                              (
                                <>
                                
                                  <Button variant="contained" onClick={(e)=>pauseRateAction(true)} >
                                      {`Pause Gold Rate`}
                                  </Button>
                                </>
                              )
                              :
                              (
                                <>
                                  <Button variant="contained" onClick={(e)=>pauseRateAction(false)} >
                                      {`Activate Gold Rate`}
                                  </Button>
                                
                                </>
                              )
                            }
                        </>
                      )
                      :
                      (
                        <>
                            <Typography variant="h5" fontWeight="bold" color="brown">
                            {`Current Gold Rate not available to display`}
                            </Typography>
                        </>
                      )


                    }

                      
                  </Box>
                  <DataTableSection dataList={goldRatesList} displayToastMessage={displayToastMessage}/>
                  </Stack>    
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


            {/* Tranfer modal */}
            {openRateModal && <AddGoldRatePopup closePopup={closePopup}                                                 
                        displayToastMessage={displayToastMessage}											
                        desc={`Enter the new Gold Rate`}
                        />}
       

    </>
  );
}


function DataTableSection(props) {

    const dataList=props.dataList;


  return (
    <>    

      <Typography id="transition-modal-title" variant="h3" component="h3" >
          {`Rate History`}
      </Typography>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 375 }} size="small" aria-label="a dense table">
        
          <TableHead>
            <TableRow>
              <TableCell align="center">Rate Id</TableCell>
              <TableCell align="center">Date</TableCell>
              <TableCell align="center">Rate</TableCell>
              <TableCell align="center">Created by</TableCell>
              <TableCell align="center">Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>

          {(dataList && dataList?.length !== 0) ?
          
          (
            <>
                {dataList.map((row) => (
                  <TableRow
                    key={row.name}
                    sx={{ '&:last-child td, &:last-child th': { border: 1 } }}
                  >
                    <TableCell align="center">{row.id}</TableCell>
                    <TableCell align="center">{row.rate_date}</TableCell>
                    <TableCell align="center">{row.gold_rate}</TableCell>
                    <TableCell align="center">{row.created_by}</TableCell>
                    <TableCell align="center">{row.status}</TableCell>
                  
                  </TableRow>
                ))}
            
            </>
          )
          :
          (
            <>
 
                <Box>
                    <Typography variant="h5" fontWeight="bold" color="brown">
                    {`No records available to display`}
                    </Typography>
                    
                </Box>
            
            </>
          )

            }

          </TableBody>

        </Table>
      </TableContainer>



    </>

  );
}

export default GoldRatesList;
