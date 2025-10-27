import React, { useState,useEffect } from "react";
import { useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate ,useLocation} from 'react-router-dom';
import { Box, Typography, Button, Select, MenuItem, Divider, useMediaQuery, Stack, TextField, InputAdornment, Grid } from "@mui/material";
import EventManagementAPI from "../../api/eventmanagementapi";
import ToastDisplay from "../../common/toastdisplay";
import { SUCCESS_CODE } from "../../utils/errorcodes";
import TicketBuyPopup from "./ticketbuypopup";
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import { ERROR_TOAST } from "../../utils/constants";
import DateUtil from "@/utils/helpers/dateutil";
import { URI_ETM_EVENTDETAILS, URI_ETM_MY_TICKET_DETAIL, URI_ETM_MY_TICKETS, URI_EVENTS_PAGE } from "../../api/URL";
import PageHeader from "@/components2/pageHeader";
import LoginIcon from '@mui/icons-material/Login';

import MyEventTicketsHome from "./myeventticketshome";
import WaitingOverlay from "@/utils/elements/WaitingOverlay";
import AppUtil from "@/utils/helpers/apputils";

const compName='EventDetails ';
const EventDetails = (props) => {
  
  const navigate = useNavigate();
  const location = useLocation();
  const { event } = location.state || {};
  const userInfo = useSelector(state => state.userReducer.userSD)
  const isMobile = useMediaQuery("(max-width:600px)");

  const {formatDateDDMMMYY} = DateUtil();
  const {getPublicEventImage} = AppUtil();
  const image=event?.event_image || "/images/comp/event/eventdefault.jpg";  
  const gbEvent=event?.gb_event;
  const convenienceCharge=(gbEvent)?0:0.5;
  
  const [ticketsToBuy, setTicketsToBuy] = useState(1);
  const [partipantName, setPartipantName] = useState();
  const [partipantNumber, setPartipantNumber] = useState();
  const [isConfirmed, setIsConfirmed] = useState(false);
  
  const totalTicketCost = ticketsToBuy * event?.ticket_price + convenienceCharge;


  const {getEventDetail,bookETMTickets} = EventManagementAPI();

  //List configs  
  
  const [loading, setLoading] = useState(false);
  const [displayStatus, setDisplayStatus] = useState(false);  
  const [ticketsAvailable, setTicketsAvailable] = useState(true);  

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

  const [formData, setFormData] = useState({  });
  const [ticketsList, setTicketsList] = useState();
  const [ticketMaster, setTicketMaster] = useState();
  const [eventMaster, setEventMaster] = useState();
  const [bookingNumber, setBookingNumber] = useState();

  const fetchData = async () => {

      clearMessage();

      setLoading(true);

          var requestBody ={ 
              email:userInfo?.email,
              etm_id: event.id           
          }
      
          const responsedata = await getEventDetail(requestBody);
          if( responsedata.responseCode === SUCCESS_CODE){
              const eventDetails=responsedata.respObject.event_details
              setFormData(eventDetails);              
              setDisplayStatus(true);
              console.log(`${compName}: Success on Events detail fetch. `,responsedata.respObject.event_details);
          }
          else{
              setDisplayStatus(false);                
              console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
          }
     
      setLoading(false);

  }

    useEffect(() => {
        console.log(`${compName}: UseEffect[] initialising ...`);
        fetchData();   

    }, []);

    useEffect(() => {    
        console.log(compName+" Use effect[formData] initialising ",formData);         
    }, [formData]);

  const handleBuyTickets = async (paidCcy) => {

    setLoading(true);

    var requestBody ={ 
        email:userInfo?.email,
        etm_id: event.id,     
        p_name: partipantName,
        p_number: partipantNumber,
        ticket_count: ticketsToBuy,
        paid_ccy: paidCcy      
    }

    const responsedata = await bookETMTickets(requestBody);
    if( responsedata.responseCode === SUCCESS_CODE){
        const ticket_details=responsedata.respObject.tickets_list;
        setBookingNumber(responsedata.respObject.ticket_master?.booking_number);
        setTicketMaster(responsedata.respObject.ticket_master);
        setTicketsList(responsedata.respObject.tickets_list);
        setEventMaster(responsedata.respObject.event_master);              
        setIsConfirmed(true);
        console.log(`${compName}: Success on Ticket booking. `,responsedata.respObject.ticket_details);
    }
    else{
        setIsConfirmed(false);       
        displayToastMessage(ERROR_TOAST,"Ticket booking failed: "+responsedata.responseMessage)       
        console.error(`${compName}: Ticket booking fialed. ` + responsedata.responseMessage);
    }

    setLoading(false);


  };

  const resetPurchase = () => {
    setIsConfirmed(false);
    setTicketsToBuy(1);
  };

  const validateLastBookingDate = () => {
    
    const lastBookingDate = new Date(formData?.last_booking_date);
    const todayDate = new Date();
    return lastBookingDate > todayDate;
  };

  const [payConfirmationModal, setPayConfirmationModal] = useState(false); 
  
  const openPaymentConfirmation = async (e) => {   
      e.preventDefault();           
      if(validate()){
        setPayConfirmationModal(true);
      }else{
        displayToastMessage(ERROR_TOAST,"Please fill the mandatory fields to proceed with booking")   
      }
      
  }

  const validate = () => {
    var check1=validateParticipantName(partipantName);
    var check2=validateParticipantNumber(partipantNumber);
    return (check1 && check2 );
  };

  const closeJCModal = async (response) => {           
      
      setPayConfirmationModal(false);
      if (response === 'GBUSD' || response === 'USDT'){
            handleBuyTickets(response)
      }
  }

  const [pNameError, setPnameError] = useState('');
  const validateParticipantName = (pName) => {

    return (pName && pName !== '' && pName.length > 2 );

  };
  const handleParticipantName = (e) => {
    const { name, value } = e.target; 
    if(validateParticipantName(value)){
    //if(true){
      setPartipantName(value)  ;
      setPnameError('');      
    }else{
      setPnameError('Invalid Participant name');      
    }   
    
  };

  const [pNumberError, setPnumberError] = useState('');
  const validateParticipantNumber = (pNumber) => {

    return (pNumber && pNumber !== '' && pNumber.length > 8 );

  };
  const handleParticipantNumber = (e) => {
    const { name, value } = e.target; 
    if(validateParticipantNumber(value)){
    //if(true){
        setPartipantNumber(value)  ;
        setPnumberError('');      
    }else{
        setPnumberError('Invalid Participant phone number');      
    }   
    
  };

  const setTicketCount = (count) => {
    const availableTickets=(event?.max_tickets-event?.booked_tickets)
    setTicketsToBuy(count);
    setTicketsAvailable(count<=availableTickets);
    
  };

    const viewTicket = async (e) => {    
        navigate(URI_ETM_MY_TICKET_DETAIL , { state: {                                             
                                            bookingNumber: bookingNumber,
                                        } });
    }

  const goBack = async (e) => {    
      navigate(URI_EVENTS_PAGE);
  }


  return (
    <>
    		<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} />

            <Stack  my={3} direction={{ xs: 'row', sm: 'row' }}
                    spacing={2} alignItems="center" justifyContent="space-between">

                <PageHeader title={'Event Details'}/>
                
                <Stack direction="row" alignItems="center" spacing={3}>
                    <Button variant="contained" onClick={goBack}  endIcon={<LoginIcon />}>
                            Back
                    </Button>
                </Stack>
            </Stack>

            <Box display="flex" flexDirection={isMobile ? "column" : "row"} p={3} gap={3}>
                
                {/* Left Section - Event Details */}
                <Box flex={3}>
                    <Typography variant="h3" fontWeight="bold">{event?.event_name}</Typography>
                    <Stack direction={'row'} spacing={2}>
                        <Typography variant="subtitle1">{`${formatDateDDMMMYY(event?.event_date)}`}</Typography>
                        <Typography variant="subtitle1">{`${event.event_time_start} to ${event.event_time_end}`}</Typography>
                    </Stack>
                    
                    <Typography  variant="body1">Available Tickets: {(event?.max_tickets-event?.booked_tickets)}</Typography>
                    <Typography  variant="body1">Last Booking date: {`${formatDateDDMMMYY(formData?.last_booking_date)}`}</Typography>
                    <Box my={2}>
                    <img src={getPublicEventImage(event.id)} alt={event?.event_name} style={{ width: "100%", maxHeight: 300, objectFit: "cover" }} />
                    </Box>
                    <Typography variant="body1" my={2}>{formData?.description}</Typography>
                    <Typography variant="h6" mt={3}>Terms & Conditions</Typography>
                    <Typography variant="body2" my={1}>{formData?.terms || 'NA'}</Typography>
                    {/* <Typography variant="h6" mt={3}>Prerequisites</Typography>
                    <Typography variant="body2" my={1}>{formData?.prerequisites || 'NA'}</Typography> */}
                </Box>



                {/* Right Section - Ticket Booking */}
                <Box flex={1} position={isMobile ? "static" : "sticky"} top={20} border="1px solid #ccc"
                    p={2} borderRadius={2}>

                {       
                    (validateLastBookingDate())?
                    (
                        <>
                            {isConfirmed ? (
                                <Box>
                                    <Typography variant="h5" fontWeight="bold" color="green">
                                    Ticket Confirmed!
                                    </Typography>
                                    <Typography variant="h6">Booking Number: {bookingNumber}</Typography>
                                    <Divider sx={{ my: 2 }} />
                                    <Typography>Total Tickets Bought: {ticketMaster.ticket_count}</Typography>
                                    <Typography>Ticket Amount: {ticketMaster.total_ticket_amount} GBUSD/USDT</Typography>
                                    <Typography>Booking Date: {formatDateDDMMMYY(ticketMaster.booking_date)}</Typography>
                                    <Divider sx={{ my: 2 }} />
                                    <Typography>{eventMaster.event_name}</Typography>
                                    <Typography>Event Date: {formatDateDDMMMYY(eventMaster.event_date)}</Typography>
                                    <Typography>Event Time: {`${eventMaster.event_time_start} to ${eventMaster.event_time_end}`}</Typography>

                                    <Button variant="contained" color="primary" sx={{ mt: 2 }} 
                                        onClick={(e) => viewTicket(e)}>
                                        View Ticket
                                    </Button>
                                    {/* <Button variant="contained" color="primary" sx={{ mt: 2 }}>
                                    Print / Download Ticket
                                    </Button> */}
                                </Box>
                                ) : (
                                <Box>
                                    <WaitingOverlay loading={loading}>
                                        <Typography variant="h6" fontWeight="bold">Book Tickets</Typography>
                                        <Typography mt={2}>Ticket Price: ${event?.ticket_price}</Typography>

                                        {

                                            ((event?.max_tickets-event?.booked_tickets) > 0)?
                                            (
                                                <>

                                                            
                                                    <Stack spacing={2} direction="row" alignItems="center">
                                                        <Grid container alignItems="center">
                                                            
                                                            <Grid item xs={6}>
                                                            <Typography>No of Tickets:</Typography>
                                                            </Grid>
                                                            
                                                            <Grid item xs={6}>
                                                            <Select
                                                                value={ticketsToBuy}
                                                                onChange={(e) => setTicketCount(e.target.value)}
                                                                fullWidth
                                                                sx={{
                                                                ".MuiSelect-select": {
                                                                    paddingLeft: "8px", // Adjust padding as needed
                                                                },
                                                                }}

                                                            >
                                                                {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
                                                                <MenuItem key={num} value={num}>
                                                                    {num}
                                                                </MenuItem>
                                                                ))}
                                                            </Select>
                                                            </Grid>
                                                        </Grid>
                                                    </Stack>

                                                    {
                                                        (ticketsAvailable)?
                                                        (
                                                            <>
                                                                <Typography mt={2}>Cost of Tickets: {event?.ticket_price * ticketsToBuy} GBUSD</Typography>
                                                                <Typography>Convenience Charge: {convenienceCharge} GBUSD</Typography>
                                                                <Divider sx={{ my: 2 }} />
                                                                <Typography variant="h6" fontWeight="bold">
                                                                    Total Cost: ${totalTicketCost}
                                                                </Typography>
                                                                
                                                                <TextField size="small" color="primary" autoFocus name="p_name" label="Partcipant Name" 
                                                                    margin="normal" variant="outlined" autoComplete="off" fullWidth				
                                                                    onBlur={(e) => handleParticipantName(e)}
                                                                    error={!!pNameError} // Set error state based on validation
                                                                    helperText={pNameError} // Show error message if validation fails
                                                                    InputProps={{
                                                                        startAdornment: (
                                                                        <InputAdornment position="start">
                                                                            <AccountBoxIcon />
                                                                        </InputAdornment>
                                                                        ),
                                                                    }}
                                                                />

                                                                <TextField size="small" color="primary" name="p_number" label="Mobile Number" 
                                                                    margin="normal" variant="outlined" autoComplete="off" fullWidth				
                                                                    onBlur={(e) => handleParticipantNumber(e)}
                                                                    error={!!pNumberError} // Set error state based on validation
                                                                    helperText={pNumberError} // Show error message if validation fails
                                                                    InputProps={{
                                                                        startAdornment: (
                                                                        <InputAdornment position="start">
                                                                            <LocalPhoneIcon />
                                                                        </InputAdornment>
                                                                        ),
                                                                    }}
                                                                />
                                                                <Box display="flex" gap={2} mt={2} flexDirection={isMobile ? "column" : "row"}>
                                                                <Button variant="contained" color="success" onClick={(e)=>openPaymentConfirmation(e)}>
                                                                    Buy Tickets
                                                                </Button>
                                                                <Button variant="outlined" color="secondary" onClick={()=>resetPurchase()}>
                                                                    Reset
                                                                </Button>
                                                                </Box>                                                                    
                                                            </>
                                                        )
                                                        :
                                                        (
                                                            <>
                                                                <Box mt={2}>
                                                                    <Typography variant="h5" fontWeight="bold" color="brown">
                                                                        Sorry ! Not enough tickets are available to buy!
                                                                    </Typography>
                                                                    
                                                                </Box>
                                                            
                                                            </>
                                                        )
                                                    }



                                                
                                                </>
                                            )
                                            :
                                            (
                                                <>

                                                    <Box>
                                                        <Typography variant="h5" fontWeight="bold" color="red">
                                                            Sorry ! All tickets sold out!
                                                        </Typography>
                                                        
                                                    </Box>
                                                
                                                </>
                                            )

                                        }

                                    </WaitingOverlay>

                                </Box>
                            )}

                        </>
                    ):
                    (
                        <>

                                <Box>
                                    <Typography variant="h5" fontWeight="bold" color="red">
                                        Sorry ! Last Booking date has expired!
                                    </Typography>
                                    
                                </Box>
                        
                        </>
                    )

                }

                </Box>
            </Box>    

                {
                    (userInfo?.email === event?.created_by) &&
                    <>
                        <Divider sx={{ my: 2 }} />
                        <Box flex={3}>

                            <MyEventTicketsHome event={event}/>

                        </Box>
                                
                    </>
                }

                
			        {/* Confirmation modal */}
					{payConfirmationModal && <TicketBuyPopup closePopup={closeJCModal} 
																	message={`Confirm to buy ticket !`}		
                                                                    purchasevalue={totalTicketCost}															
																	displayToastMessage={displayToastMessage}
                                                                    payingAmount={totalTicketCost}
																	desc={`Select the currency to pay for ${ticketsToBuy} ticket(s)`}
																	/>}


    </>

  );
};

export default EventDetails;
