import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

// Icons

import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';

import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import ToastDisplay from '@appcomponents/common/toastdisplay';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Box, LinearProgress } from '@mui/material';
import PageHeaderSection from '../pageheadersection';

import EventManagementAPI from '../../api/eventmanagementapi';
import EventCardDis from './EventCardDis';


const compName='EventsPage';
const EventsPage = () => {

    const userInfo = useSelector(state => state.userReducer.userSD);
            
	const navigate = useNavigate();

    const {getEventsList} = EventManagementAPI();

    //List configs
    const pageName="Events";
    const listName='event_master_list';
    const [loading, setLoading] = useState(false);

	const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
  
	const clearMessage = () => {
	  setToastMessage('');
	  setVariant('');
	};
	
	const displayToastMessage = (variant, message) => {
	  setVariant(variant);
	  setToastMessage(message);
	  setToggleMessage(!toggleMessage);
	};


    const [displayStatus, setDisplayStatus] = useState(false);    
    const [eventCount, setEventCount] = useState();    
    
    const [formData, setFormData] = useState({  });

    const fetchData = async () => {

        clearMessage();

        if(!userInfo?.email){
            console.error(`${compName}: User email not available, Unable to fetch details. `);
            return;
        }

        setLoading(true);

            var requestBody ={ 
                email:userInfo?.email            
            }
        
            const responsedata = await getEventsList(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
                const eventsList=responsedata.respObject[listName]
                setFormData([...eventsList]);
                setEventCount((eventsList)?eventsList?.length:0);
                setDisplayStatus(true);
                console.log(`${compName}: Success on Events detail fetch. `,responsedata.respObject[listName]);
            }
            else{
                setDisplayStatus(false);                
                console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
            }
       
        setLoading(false);

    }
    
    const reload = async () => {
        clearMessage(); 
        fetchData();         
    };

    useEffect(() => {
        console.log(`${compName}: UseEffect[userInfo] initialising ...`);
        fetchData();   

    }, [userInfo]);



    useEffect(() => {    
    console.log(compName+" Use effect[formData] initialising ",formData);         
    }, [formData]);
    



  return (
    <>

		{console.log(`${compName}: Rendering .... `,formData)}
		<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} />
        <WaitingOverlay loading={loading}>
		
            <PageHeaderSection PageName={pageName}/>

            <Stack my={5} direction={{ xs: 'row', sm: 'row' }}
                    spacing={1} alignItems="center" justifyContent="space-between">

                    <Stack direction="row" alignItems="center" spacing={2}>
                        <Button variant="contained" onClick={reload} startIcon={<RefreshIcon />}>
                                Refresh
                        </Button>
                    </Stack>
                    <Typography variant='h5'>
                            {`Total Events: ${eventCount}`}
                    </Typography>

            </Stack>


            {loading &&  <LinearProgress color={'primary'} />}

            {
                <>       
                    {displayStatus && 
                            <>
                                <Grid container spacing={3}   mb={10}>

                                        {formData.map((listItem,index) => (

                                                    <Grid item xs={12} sm={12} md={6} key={index}>
    {/* 
                                                        <EventCard cardData={listItem}
                                                            openItemScreen={openItem} 
                                                            closeFunction={closePopup}
                                                            reload={reload}
                                                            displayToastMessage={displayToastMessage}
                                                            /> */}

                                                            <EventCardDis event={listItem}/>

                                                    </Grid>

                                                ))                                                                                  
                                        }


                                </Grid>
                            </>

                    }

                    {(!formData || formData?.length == 0) && 
                            <>

                                    <Box display="flex" flexDirection={"column"} p={3} gap={3}>

                                    <Stack direction="column" alignItems="center" spacing={3}>
                                            <Typography variant='h4'>
                                                    {`No active events available to display`}
                                            </Typography>                                        
                                    </Stack>


                                    </Box>

                            </>

                    }

            
                </>

            }
              
        </WaitingOverlay>

        

    </>
  );
};




export default EventsPage;
