import React, { useState,useEffect } from "react";
import { Link as RouterLink, useNavigate ,useLocation} from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Box, Button, Typography, Grid, Paper, Divider, Tooltip, IconButton, useMediaQuery, Stack } from "@mui/material";
import DateUtil from "@/utils/helpers/dateutil";
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import LoginIcon from '@mui/icons-material/Login';
import TelegramIcon from '@mui/icons-material/Telegram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { copyToClipboard2 } from "../../utils/util";
import MediaUtil from "@/utils/helpers/mediautils";
import EventManagementAPI from "../../api/eventmanagementapi";
import { SUCCESS_CODE } from "../../utils/errorcodes";
import PageHeaderSection from "../pageheadersection";
import PageHeader from "@/components2/pageHeader";
import { URI_ETM_MY_TICKETS } from "../../api/URL";

// import { jsPDF } from "jspdf";

const compName='TicketDetails ';
const TicketDetails = () => {

    const navigate = useNavigate();
    const {getBookingDetails} = EventManagementAPI();
    const location = useLocation();
    const { bookingNumber} = location.state || {};
    const userInfo = useSelector(state => state.userReducer.userSD)
    const {formatDateDDMMMYY} = DateUtil();
    const {shareOnWhatsApp,shareOnTelegram} = MediaUtil();

  const isMobile = useMediaQuery("(max-width:600px)");


  const [event, setEvent] = useState();
  const [eventDetail, setEventDetail] = useState();
  const [ticketMaster, setTicketMaster] = useState();
  const [ticketsList, setTicketsList] = useState();
  
  const [loading, setLoading] = useState(false);
  const [displayStatus, setDisplayStatus] = useState(false);  

   
  const fetchData = async () => {

      //clearMessage();

      setLoading(true);

          var requestBody ={ 
              email:userInfo?.email,
              booking_number: bookingNumber           
          }
      
          const responsedata = await getBookingDetails(requestBody);
          if( responsedata.responseCode === SUCCESS_CODE){
              
              setEventDetail(responsedata.respObject.event_details);  
              setEvent(responsedata.respObject.event_master);
              setTicketMaster(responsedata.respObject.ticket_master);
              setTicketsList(responsedata.respObject.tickets_list);
              setDisplayStatus(true);
              console.log(`${compName}: Success on Booking detail fetch. `,bookingNumber);
          }
          else{
    
              setEventDetail(undefined);  
              setEvent(undefined);
              setTicketMaster(undefined);
              setTicketsList(undefined);       
              setDisplayStatus(false);   
              console.error(`${compName}: Unable to fetch booking details. ` + responsedata.responseMessage);
          }
     
      setLoading(false);

  }

  useEffect(() => {
      console.log(`${compName}: UseEffect[] initialising ...`);
      fetchData();   
  
  }, []);

  useEffect(() => {
    console.log(`${compName}: UseEffect[displayStatus] initialising ...`);
  
  }, [displayStatus]);

  // const handleDownloadPDF = (ticket) => {
  //   const doc = new jsPDF();
  //   doc.text(`Ticket Number: ${ticket.number}`, 10, 10);
  //   doc.text(`Event Name: ${ticket.eventName}`, 10, 20);
  //   doc.text(`Venue: ${ticket.venue}`, 10, 30);
  //   doc.text(`Date & Time: ${ticket.dateTime}`, 10, 40);
  //   doc.text(`Host: ${ticket.hostName} (${ticket.hostEmail})`, 10, 50);
  //   doc.text(`Booking Date: ${ticket.bookingDate}`, 10, 60);
  //   doc.save(`Ticket_${ticket.number}.pdf`);
  // };

  const handleEmailTicket = (ticket) => {
    // Simulate email functionality
    alert(`Email sent to ${ticket.email} for Ticket ${ticket.number}`);
  };

  const iconColor = 'brown';
  
const messageTemplate = `
I am happy to invite you to

Event Name: ${event?.event_name}
Event Date: ${formatDateDDMMMYY(event?.event_date)}
Time: ${event?.event_time_start} to ${event?.event_time_end} 

Ticket Number: {ticketnumber} 

Venue: 
${eventDetail?.event_address}
----------------------------------
`;
	
	  // Function to replace placeholders dynamically
	  const createMessage = (ticketNumber) => {
		return messageTemplate
		  .replace('{ticketnumber}', ticketNumber)

	  };


	const sendInWhatsApp = (ticketNumber) => {
		const message = createMessage(ticketNumber);
		shareOnWhatsApp(message,userInfo?.nick_name);
	};
	
	const sendInTelegram = (ticketNumber) => {
		const message = createMessage(ticketNumber);
		shareOnTelegram(message,userInfo?.nick_name);
	};

  const copyToCliboard = (ticketNumber) => {
		const message = createMessage(ticketNumber);
		copyToClipboard2(message);
	};

  const gotoTicketsList = async (e) => {    
      navigate(URI_ETM_MY_TICKETS);
  }

  return (

    <>
      {console.log("ticketdetails : ",ticketsList)}
      

      <Stack  my={5} direction={{ xs: 'row', sm: 'row' }}
                    spacing={2} alignItems="center" justifyContent="space-between">

                    <PageHeader title={'Ticket Details'}/>
                    
                    <Stack direction="row" alignItems="center" spacing={6}>
                            
                            {/* <Button variant="contained" onClick={createNewWallet} startIcon={<CloudDownloadIcon />}>
                                    Create Wallet
                            </Button> */}
                            <Button variant="contained" onClick={gotoTicketsList}  endIcon={<LoginIcon />}>
                                  Back
                            </Button>

                    </Stack>

      </Stack>


      <Box sx={{ p: 1 }}>

      {
        (displayStatus)?
        (
          <>
            <Stack direction={'row'} spacing={2} paddingLeft={3}>
              <Typography variant="h4" fontWeight="bold">Booking #: {bookingNumber}</Typography>

            </Stack>
            
            <Box display="flex" flexDirection={isMobile ? "column" : "row"} p={2} gap={2}>
                <Box flex={1} position={isMobile ? "static" : "sticky"} top={20} border="1px solid #ccc"
                    p={1} borderRadius={2}>
                  <Paper elevation={3} sx={{ mb: 2, p: 1 }}>

                  <Grid item xs={12}>
                    <Typography variant="h4" fontWeight="bold">{event?.event_name}</Typography>
                    <Typography variant="subtitle1">{`${formatDateDDMMMYY(event?.event_date)}`}</Typography>
                    <Typography variant="body1">{`${event?.event_time_start} to ${event?.event_time_end}`}</Typography>

                  </Grid>

                  <Divider sx={{ my: 1, width: "100%" }} />

                  <Grid item xs={12}>
                  <Typography variant="h4" fontWeight="bold">Venue</Typography>
                  <Typography variant="subtitle1">
                      {eventDetail?.venue_name}
                    </Typography>
                    <Typography variant="body1">
                      {eventDetail?.event_address}
                    </Typography>
                  </Grid>

                  <Divider sx={{ my: 1, width: "100%" }} />
                  <Typography variant="h4" fontWeight="bold">Hosted by</Typography>
                  <Grid item xs={12}>
                    <Typography variant="body1">
                      {event?.host_name} 
                    </Typography>
                    <Typography variant="body1">
                      {eventDetail?.host_email}, {eventDetail?.host_phone}
                    </Typography>
                  </Grid>

                  <Divider sx={{ my: 1, width: "100%" }} />
                  <Typography variant="h4" fontWeight="bold">Ticket cost</Typography>
                  <Grid item xs={12}>
                        <Typography>Total Tickets: {ticketMaster.ticket_count}</Typography>
                        <Typography>Booking Amount: {ticketMaster.total_ticket_amount} GBUSD/USDT</Typography>
                        <Typography>Booking Date: {formatDateDDMMMYY(ticketMaster.booking_date)}</Typography>
                  </Grid>           

                  </Paper>

                </Box>
                <Box flex={3} >
                      <>
                          {ticketsList?.map((ticket, index) => (
                              <Paper key={index} elevation={3} sx={{ mb: 2, p: 2 }}>
                                <Grid container spacing={2}>
                                  
                                  <Grid item xs={12}>
                                    <Typography variant="h4">Ticket Number: {ticket?.ticket_number}</Typography>
                                    <Typography variant="body2">
                                      Booking Date: {ticket?.createdDate}
                                    </Typography>
                                    <Typography variant="body2">
                                      Booking #: {bookingNumber}
                                    </Typography>
                                    <Typography variant="body2"> Ticket Cost: {ticket.ticket_amount} GBUSD/USDT</Typography>
                                  </Grid>

                                  <Divider sx={{ my: 1, width: "100%" }} />


                                  <Grid item xs={12} sx={{ display: "flex", justifyContent: "space-between" }}>
                                    {/* <Button
                                      variant="contained"
                                      color="primary"
                                      onClick={() => handleDownloadPDF(ticket)}
                                    >
                                      Download PDF
                                    </Button> */}
                                    {/* <Button
                                      variant="outlined"
                                      color="secondary"
                                      onClick={() => handleEmailTicket(ticket)}
                                    >
                                      Email Ticket
                                    </Button> */}

                                    <Typography textAlign="center" variant="h6" component="h6" >
                                        {`Share Ticket:` }
                                      </Typography>

                                      <Tooltip title="Copy">
                                        <IconButton  onClick={()=>copyToCliboard(ticket.ticket_number)}>
                                        <ContentCopyIcon sx={{ color: iconColor }}/>
                                        </IconButton>
                                      </Tooltip>

                                      <Tooltip title="Share on WhatsApp">
                                        <IconButton onClick={()=>sendInWhatsApp(ticket.ticket_number)}>
                                        <WhatsAppIcon sx={{ color: iconColor }}/>
                                        </IconButton>
                                      </Tooltip>

                                      <Tooltip title="Share on Telegram">
                                        <IconButton onClick={()=>sendInTelegram(ticket.ticket_number)}>
                                        <TelegramIcon sx={{ color: iconColor }}/>
                                        </IconButton>
                                      </Tooltip>

                                  </Grid>
                                </Grid>
                              </Paper>
                            ))}                      
                      </>
                </Box>
            </Box>

              
          </>
        )
        :
        (
          <>

                <Typography variant="h4" gutterBottom>
                  Oops, Something went wrong. Ticket details are not available
                </Typography>
          
          </>
        )
      }
      </Box>


    </>
  );
};

export default TicketDetails;
