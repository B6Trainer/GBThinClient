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


const compName='MyTicketsHome';
const MyTicketsHome = () => {


  const userInfo = useSelector(state => state.userReducer.userSD);
  const pageName='My Booked Tickets';
  const listName='ticket_master_list';

  const {getMyETMTickets} = EventManagementAPI();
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
  const [eventCount, setEventCount] = useState(0);    
  
  const [formData, setFormData] = useState({  });
  

  const fetchData = async () => {

      clearMessage();

      setLoading(true);

          var requestBody ={ 
              email:userInfo?.email            
          }
      
          const responsedata = await getMyETMTickets(requestBody);
          if( responsedata.responseCode === SUCCESS_CODE){
              const ticketsList=responsedata.respObject[listName]
              setFormData(ticketsList);
              setEventCount((ticketsList)?ticketsList?.length:0);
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


  const bookedTicketsList = [
    {
      bookingNumber: "B12345",
      eventName: "React Conference 2024",
      eventDateTime: "2024-12-15 10:00 AM",
      host: "John Doe",
      tickets: [
        { ticketNumber: "T123-01", seat: "A1", price: "$50" },
        { ticketNumber: "T123-02", seat: "A2", price: "$50" },
      ],
    },
    {
      bookingNumber: "B12346",
      eventName: "Tech Expo 2024",
      eventDateTime: "2024-12-20 2:00 PM",
      host: "Jane Smith",
      tickets: [
        { ticketNumber: "T124-01", seat: "B1", price: "$70" },
      ],
    },
  ];


  const reload = async () => {
    clearMessage(); 
    fetchData();         
  };

  return (
    <>
    	<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
      <PageHeaderSection PageName={pageName}/>

      <Stack my={5} direction={{ xs: 'row', sm: 'row' }}
				spacing={1} alignItems="center" justifyContent="space-between">

                <Stack direction="row" alignItems="center" spacing={2}>
                    <Button variant="contained" onClick={reload} startIcon={<RefreshIcon />}>
                            Refresh
                    </Button>
                </Stack>
                <Typography variant='h5'>
                        {`Total Tickets: ${eventCount}`}
                </Typography>

		  </Stack>

      {loading &&  <LinearProgress color={'primary'} />}

      {
            <>       
                {displayStatus && 
                        <>
                          <BookedTickets  bookedTicketsList={formData}/>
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


export default MyTicketsHome;
