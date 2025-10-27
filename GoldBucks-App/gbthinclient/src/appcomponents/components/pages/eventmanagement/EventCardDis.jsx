import React,{ useState,useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Card, CardHeader, CardContent,  Divider, Typography, Box, Stack, Grid, Button } from '@mui/material';
import { URI_CREATE_ETM_EVENT, URI_ETM_EVENTDETAILS, URI_LOGIN } from '../../api/URL';
import BlinkingElement from '@/utils/elements/BlinkingElement';
import DateUtil from '@/utils/helpers/dateutil';
import AddEventImagePopup from './addeventimagepopup';
import AppUtil from '@/utils/helpers/apputils';

const EventCardDis = (props) => {

  const userInfo = useSelector(state => state.userReducer.userSD);
  const event=props.event;  
  const navigate = useNavigate();
  const {formatDateDDMMMYY} = DateUtil();
  const {getPublicEventImage} = AppUtil();


  const date=formatDateDDMMMYY(event.event_date);
  const startTime=event.event_time_start;
  const endTime=event.event_time_end;
  
  //const image=event.event_image || "/images/comp/event/eventdefault.jpg";
  
  //const imageuri="/tc/v1/apppublic/geteventimage";
  //const hostName='http://localhost:8120';
  //const image=hostName+imageuri+`?etm_id=${event.id}` || "/images/comp/event/eventdefault.jpg";


  const maxTickets=event.max_tickets;
  const bookedTickets=event.booked_tickets;
  const ticketPrice=event.ticket_price;
  const eventMode=event.event_mode;
  const eventCategory=event.event_category;
  const eventStatus=event.event_status;
  
  const availableTickets=maxTickets-bookedTickets;
  
  const freeEvent=event.freeEvent;
  const gb_event=event.gb_event;
 
  const [openAddImageModal, setOpenAddImageModal] = useState(false); 

  const gotoEventDetails = async () => {    
    navigate(URI_ETM_EVENTDETAILS , { state: { event: event } });
	}

  const gotoEditEvent = async () => {    
    navigate(URI_CREATE_ETM_EVENT , { state: { eventId: event.id } });
	}

  const openPopup = async () => {   		
    setOpenAddImageModal(true);
  }
  
  const closePopup = async (response) => {           		
    setOpenAddImageModal(false);		
    //fetchImages();     
  }

  return (
    <Card sx={{ margin: 2, padding: 2 }}>
      {/* Header */}
      <CardHeader
        title={
          <>
            <Box display="flex" justifyContent="space-between">
            <Typography variant="h4" fontWeight="bold">{event?.event_name}</Typography>
            <Typography variant="h5">{`${event?.event_mode} event`}</Typography>            
            </Box>

            <Box display="flex"  justifyContent="flex-start" gap={2} alignContent={'end'}>            
            <Typography variant="body1">{`${date}`}</Typography>
            <Typography variant="body1">{`${startTime} to ${endTime}`}</Typography>
            </Box>
          
          </>

          
        }
        sx={{ padding: 1, borderBottom: '1px solid #ddd' }}
      />

      {/* Body */}
      <CardContent>
        <Box display="flex" alignItems="center" gap={2}>
          <img src={getPublicEventImage(event.id)} alt="https://via.placeholder.com/80" style={{ width: 80, height: 80, objectFit: 'cover' }} />
          <Box>            
            <Typography variant="body2">Ticket Price: {ticketPrice} GBUSD/USDT</Typography>
            <Typography variant="body2">Available Tickets: {availableTickets}</Typography>
            <Typography variant="body2">Booked Tickets: {bookedTickets}</Typography>
            
          </Box>
        </Box>
        <Divider sx={{ my: 2 }} />

        <Grid item xs={12} sm={12} md={12} 	>
        <Stack spacing={6} direction={'row'}>
          <Stack >
          <Typography variant="subtitle1">Hosted by </Typography>
          <Typography variant="subtitle2">{event.host_name}</Typography>

          </Stack>

          <Stack direction={'row'} spacing={2}>
            {
              (availableTickets)?
              (
                <>
                  <BlinkingElement>
                    <Button variant="contained" onClick={(e)=>gotoEventDetails()} 
                      sx={{ color: 'green', '&:hover': { backgroundColor: '#115293' } }}
                      >
                        Book Now
                    </Button>
                  </BlinkingElement>  

                </>
              ):
              (
                <>
                    <Box>
                        <Typography variant="h4" fontWeight="bold" color="red">
                            Sold Out!
                        </Typography>
                        
                    </Box>
                
                </>
              )
            }
    
          </Stack>
        

        </Stack>

        </Grid>
        {
          (userInfo?.email === event?.created_by) &&
          <>
            <Divider sx={{ my: 2 }} />
            <Grid item xs={12} sm={12} md={12} 	>
              <Stack spacing={6} direction={'row'}>
                
                  <Stack direction={'row'} spacing={2}>
                    <Button variant="contained" onClick={(e)=>gotoEditEvent()} >
                        Edit Event
                    </Button>
                    <Button variant="contained" onClick={(e)=>gotoEventDetails()} >
                        View Details
                    </Button>
                    <Button variant="contained" onClick={() => openPopup()} >
                        Edit Event Image
                    </Button>

                  </Stack>

              </Stack>
            </Grid>
                        
          </>
       }
      </CardContent>

      {/* Footer */}
      {/* <CardFooter>
        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
          Event Type: {eventType === 'online' ? 'Online' : 'Offline'}
        </Typography>
      </CardFooter> */}

      {/* Add Image  modal */}
      {openAddImageModal && <AddEventImagePopup closePopup={closePopup}                                                                 							
                desc={`Add new  Image`} event={event}
                />}

    </Card>


  );
};



export default EventCardDis;
