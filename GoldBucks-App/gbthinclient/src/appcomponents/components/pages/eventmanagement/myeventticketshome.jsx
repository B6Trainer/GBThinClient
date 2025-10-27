import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';


import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import { Alert, Button, Stack, Typography } from '@mui/material';

import { SUCCESS_CODE } from '../../utils/errorcodes.jsx';
import BookedTickets from './BookedTickets.jsx';
import EventManagementAPI from '../../api/eventmanagementapi.jsx';
import ToastDisplay from '../../common/toastdisplay.jsx';
import RefreshIcon from '@mui/icons-material/Refresh';
import { LinearProgress } from '@mui/material';
import MyEventTickets from './MyEventTickets.jsx';


const compName='MyEventTicketsHome';
const MyEventTicketsHome = (props) => {

  const event =props.event;

  const userInfo = useSelector(state => state.userReducer.userSD);
  const pageName='My Event Booked Tickets';
  const listName='ticket_master_list';

  const {getMyEventTickets} = EventManagementAPI();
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
	  setToastMessage('');
	  setVariant('');
	};

  const [loading, setLoading] = useState(false);   
  const [displayStatus, setDisplayStatus] = useState(false);    
  const [bookingCount, setBookingCount] = useState(0);    
  
  const [formData, setFormData] = useState();
  

  const fetchData = async () => {

      clearMessage();

      setLoading(true);

          var requestBody ={ 
              email:userInfo?.email,
              etm_id:event.id            
          }
      
          const responsedata = await getMyEventTickets(requestBody);
          if( responsedata.responseCode === SUCCESS_CODE){
              const masterTicketsList=responsedata.respObject[listName]
              setFormData(masterTicketsList);
              setBookingCount((masterTicketsList)?masterTicketsList?.length:0);
              setDisplayStatus(true);
              console.log(`${compName}: Success on Ticket detail fetch. `,responsedata.respObject[listName]);
          }
          else{
              setDisplayStatus(false);                
              console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
          }
     
      setLoading(false);

  }


  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, []);

  const reload = async () => {
    clearMessage(); 
    fetchData();         
  };

  let ticketCount = formData?.reduce((total, masterTicket) => {
    return total + masterTicket?.tickets_list.length;
  }, 0);

  return (
    <>
    	<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

      <Stack my={5} direction={{ xs: 'row', sm: 'row' }}
				spacing={1} alignItems="center" justifyContent="space-between">

                <Stack direction="row" alignItems="center" spacing={2}>
                  <Typography variant='h5'>
                          {`Tickets Booked`}
                  </Typography>

                  <Typography variant='h5'>
                          {`Total Booking: ${bookingCount || 0}`}
                  </Typography>
                  <Typography variant='h5'>
                          {`Total Tickets: ${ticketCount || 0}`}
                  </Typography>
                </Stack>
                
                <Stack direction="row" alignItems="center" spacing={2}>
                    <Button variant="contained" onClick={reload} startIcon={<RefreshIcon />}>                        
                    </Button>
                </Stack>

		  </Stack>

      {loading &&  <LinearProgress color={'primary'} />}

      {
            <>       
                {displayStatus && 
                        <>
                          <MyEventTickets  bookedTicketsList={formData}/>
                        </>

                }

                {(!formData || formData?.length == 0) && 
                        <>

                            <Typography variant='h4'>
                                    {`No tickets available to display`}
                            </Typography>

                        </>

                }


            </>

        }



    </>
  );
};


export default MyEventTicketsHome;
