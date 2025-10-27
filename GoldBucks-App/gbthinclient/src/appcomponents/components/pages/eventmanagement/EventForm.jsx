import React, { useState,useEffect } from "react";
import { useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate ,useLocation} from 'react-router-dom';
import {
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Typography,
  Box,
  Grid,
  Divider,
  Stack,
} from "@mui/material";
import { SUCCESS_CODE } from "../../utils/errorcodes";
import { ERROR_TOAST, SUCCESS_TOAST } from "../../utils/constants";
import EventManagementAPI from "../../api/eventmanagementapi";
import ToastDisplay from "../../common/toastdisplay";
import PageHeader from "@/components2/pageHeader";
import LoginIcon from '@mui/icons-material/Login';
import { URI_MY_EVENTS_PAGE } from "../../api/URL";

const compName='EventForm ';
const EventForm = (props) => {
    
    const navigate = useNavigate();
    const userInfo = useSelector(state => state.userReducer.userSD);
    const location = useLocation();
    const { eventId } = location.state || {};
    const [displayStatus, setDisplayStatus] = useState(false);  
    const [editEventId, setEditEventId] = useState(eventId);  


    const {createETMEvent,getEventEditDetail,updateETMEvent} = EventManagementAPI();
    const [loading, setLoading] = useState(false);
    const [eventCreated, setEventCreated] = useState(false);  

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

    const defaultFormData={
      max_tickets: "",
      ticket_price: "",
      event_name: "",
      event_mode: "",
      //eventCategory: "",
      event_date: "",
      event_time_start: "",
      event_time_end: "",
      last_booking_date: "",
      host_name: "",
      host_email: "",
      host_phone: "",
      free_event: false,
      //event_address: "",
      description: "",
      //online_link: "",
      //event_image: null,
    }
  const [formData, setFormData] = useState(defaultFormData);


  const mandatoryFields=[    
    "ticket_price",
    "event_name",
    "event_mode",    
    "event_date",
    "event_time_start",
    "event_time_end",
    "last_booking_date",
    "event_mode",
    "host_name",
    "host_email",
    "host_phone",        
    "description"    
    
  ];

  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    const inputValue = type === "checkbox" ? checked : value;
    if (name === "event_image") {
      if (files[0]?.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, event_image: "Image size should not exceed 5MB" });
        return;
      } else {
        setErrors({ ...errors, event_image: "" });
      }
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: inputValue });
      validateForm();
    }
  };

  const validateForm = () => {
    let formErrors = {};

    mandatoryFields.forEach((key) => {
      if (!formData[key] || formData[key]=== "") {
        formErrors[key] = `This field is required`;
      }
    });

    console.log("Form data ",formData);

    if (new Date(formData?.event_date) < new Date()) {
      formErrors.event_date = "Event Date should not be a past date";
    }

    
    if (new Date(formData?.last_booking_date) < new Date()) {
      formErrors.last_booking_date = "Last Booking Date should not be a past date";
    }

    if(!validateTime(formData?.event_time_start,formData?.event_time_end)){
      formErrors.event_time_end = "End time should be later than start time";
    }
    
    if(!validateDateRange(formData?.last_booking_date,formData?.event_date)){
      formErrors.last_booking_date = "Last booking date should be earlier than evendate";
    }


    if (formData.free_event === false && !formData.ticket_price) {
      formErrors.ticket_price = "Ticket price is required for paid events";
    }

    if (
      formData.host_email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.host_email)
    ) {
      formErrors.host_email = "Invalid email address";
    }
    if (
      formData.host_phone &&
      !/^\d{10}$/.test(formData.host_phone)
    ) {
      formErrors.host_phone = "Phone number should be 10 digits";
    }
    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const validateTime = (startTime, endTime) => {
    // Parse the time strings into Date objects for comparison
    const [startHour, startMinute] = startTime.split(":").map(Number);
    const [endHour, endMinute] = endTime.split(":").map(Number);
  
    const startDate = new Date();
    startDate.setHours(startHour, startMinute, 0, 0);
  
    const endDate = new Date();
    endDate.setHours(endHour, endMinute, 0, 0);
  
    // Check if end time is greater than start time
    return endDate > startDate;
  };

  const validateDateRange = (fromDate, toDate) => {
    // Parse the date strings into Date objects for comparison
    const startDate = new Date(fromDate);
    const endDate = new Date(toDate);
  
    // Check if the end date is greater than the start date
    return endDate > startDate;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;    

    try {

        setLoading(true);

        var requestBody ={ 
            email:userInfo?.email,
            event_form_data: formData      
        }
    
        const responsedata = await createETMEvent(requestBody);
        if( responsedata.responseCode === SUCCESS_CODE){
            displayToastMessage(SUCCESS_TOAST,"Event created successfully ");
            setEventCreated(true);
            console.log(`${compName}: Success on Event creation. `,responsedata.respObject);
        }
        else{                 
            setEventCreated(false);
            displayToastMessage(ERROR_TOAST,"Event creation failed: "+responsedata.responseMessage)       
            console.error(`${compName}: Event creation failed. ` + responsedata.responseMessage);
        }
    

    } catch (error) {
      console.error("Error creating event:", error);
      
      displayToastMessage(ERROR_TOAST,"Error occured while creating event ") 
    }

    setLoading(false);

  };

  const updateevent = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;    

    try {

        setLoading(true);

        var requestBody ={ 
            email:userInfo?.email,
            event_form_data: formData      
        }
    
        const responsedata = await updateETMEvent(requestBody);
        if( responsedata.responseCode === SUCCESS_CODE){
            displayToastMessage(SUCCESS_TOAST,"Event updated successfully ");            
            console.log(`${compName}: Success on Event updation. `,responsedata.respObject);
        }
        else{                 
            
            displayToastMessage(ERROR_TOAST,"Event updation failed: "+responsedata.responseMessage)       
            console.error(`${compName}: Event updation failed. ` + responsedata.responseMessage);
        }
    

    } catch (error) {
      console.error("Error creating event:", error);
      
      displayToastMessage(ERROR_TOAST,"Error occured while creating event ") 
    }

    setLoading(false);

  };
 

  const fetchData = async (eventId) => {

      clearMessage();

      setLoading(true);

          var requestBody ={ 
              email:userInfo?.email,
              etm_id: eventId           
          }
      
          const responsedata = await getEventEditDetail(requestBody);
          if( responsedata.responseCode === SUCCESS_CODE){
              const eventDetails=responsedata.respObject.event_form_data
              setFormData(eventDetails);              
              setDisplayStatus(true);
              console.log(`${compName}: Success on Event Edit detail fetch. `,responsedata.respObject.event_details);
          }
          else{
              setDisplayStatus(false);                
              console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
          }
      
      setLoading(false);

  }


  const eventMasterDetail=[
    { label: "Event Name", name: "event_name", type: "text" },
    { label: "Event Date", name: "event_date", type: "date" },
    { label: "Event Start Time", name: "event_time_start", type: "time" },
    { label: "Event End Time", name: "event_time_end", type: "time" },
    { label: "Description", name: "description", type: "text" ,multiline: true},
    
  ];

  const ticketFields=[
    { label: "Ticket Price", name: "ticket_price", type: "number", paidevent: true },
    { label: "Max Tickets", name: "max_tickets", type: "number" },
    { label: "Last Booking Date", name: "last_booking_date", type: "date" },
    
  ];

  const locationFields=[
    { label: "Venue Name", name: "venue_name", type: "text",mode:"offline"},    
    { label: "Venue Address", name: "event_address", type: "text" ,mode:"offline",multiline: true},    
    { label: "Online Link ", name: "online_link", type: "url" ,mode: "online"}, 
  ];

  const hostFields=[
    { label: "Host Name", name: "host_name", type: "text" },
    { label: "Host Email", name: "host_email", type: "email" },
    { label: "Host Phone", name: "host_phone", type: "tel" },
  ];

  useEffect(() => {    
  console.log(compName+" Use effect[formData] initialising ",formData);     
  
  }, [formData]);

  useEffect(() => {    
    console.log(compName+" Use effect[editEventId] initialising ",editEventId); 
    
    if(editEventId){
      fetchData(editEventId);
    }    
    
  }, [editEventId]);




  const dividerSx={ my: 1, md:1, width: "100%" ,borderColor:'yellow'};

    const goBack = async (e) => {    
        navigate(URI_MY_EVENTS_PAGE);
    }

    const createAnotherEvent = async (e) => {    
        
        setFormData(defaultFormData);
        setErrors({});
        setEventCreated(true);

    }
    

  return (

    <>
        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} />

        
        <Stack  my={3} direction={{ xs: 'row', sm: 'row' }}
                    spacing={2} alignItems="center" justifyContent="space-between">

                    <PageHeader title={'Create Event'}/>
                    
                    <Stack direction="row" alignItems="center" spacing={3}>
                            <Button variant="contained" onClick={goBack}  endIcon={<LoginIcon />}>
                                  My Events
                            </Button>
                    </Stack>
        </Stack>


        <Box sx={{ maxWidth: 800, mx: "auto", p: 3, boxShadow: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
            Create New Event
        </Typography>
        {
          (eventCreated)?
          (
            <>
              <Box display="flex" flexDirection={"column"} p={3} gap={3}>

                <Stack direction="column" alignItems="center" spacing={3}>
                        <Typography variant='h4'>
                                {`Event created successfully`}
                        </Typography>
                        <Button variant="contained" onClick={(e)=>createAnotherEvent(e)}  endIcon={<LoginIcon />}>
                            Create Another Event
                        </Button>
                </Stack>


              </Box>
            </>
          ):
          (
            <>
                <form onSubmit={handleSubmit}>

                  <Grid container spacing={1}>

                      <Stack spacing={2}>

                      <Typography variant="subtitle1">Event Detail</Typography>
                      {eventMasterDetail.map((field) => (
                          <Grid item xs={12} sm={12} key={field.name}>
                              <FormElement  field={field}  handleChange={handleChange} errors={errors}
                                              formData={formData}/>
                          </Grid>
                      ))}

                      {/* <Grid item xs={12} sm={6}>
                          <FormControl fullWidth size="small">
                          <InputLabel>Event Category</InputLabel>
                          <Select
                              name="eventCategory"
                              value={formData.eventCategory}
                              onChange={handleChange}
                          >
                              <MenuItem value="Music">Music</MenuItem>
                              <MenuItem value="Technology">Technology</MenuItem>
                              <MenuItem value="Art">Art</MenuItem>
                          </Select>
                          </FormControl>
                      </Grid> */}
                      <Grid item xs={12}>
                          <FormControlLabel
                          control={
                              <Checkbox
                              name="free_event"
                              checked={formData.free_event}
                              onChange={handleChange}
                              />
                          }
                          label="Free Event"
                          />
                      </Grid>

                      {/* <Grid item xs={12}>
                          <Typography variant="subtitle1">Upload Event Image</Typography>
                          <input
                          type="file"
                          name="event_image"
                          onChange={handleChange}
                          accept="image/*"
                          />
                          {errors.event_image && (
                          <Typography color="error" variant="body2">
                              {errors.event_image}
                          </Typography>
                          )}
                      </Grid> */}
                      
                      <Divider sx={dividerSx} />
                          

                      <Typography variant="subtitle1">Ticket Detail</Typography>
                      <Grid container spacing={2}>
                      {
                          
                          ticketFields.map((field) => (

                          (field?.paidevent)?
                          (
                              
                              (!formData.free_event)&& 
                              <>
                                  <Grid item xs={12} sm={6} key={field.name}>
                                      <FormElement  field={field}  handleChange={handleChange} errors={errors}
                                              formData={formData}/>
                                  </Grid>
                              </>

                          )
                          :
                          (
                              <>
                              <Grid item xs={12} sm={6} key={field.name}>
                                  <FormElement  field={field}  handleChange={handleChange} errors={errors}
                                              formData={formData}/>
                              </Grid>
                          </>
                          )


                          ))
                      }
                      
                      </Grid>

                      <Divider sx={dividerSx} />
                      
                      <Typography variant="subtitle1">Location Detail</Typography>

                      <Grid container spacing={2}>

                          <Grid item xs={12} sm={6}>
                              <FormControl fullWidth size="small">
                              <InputLabel>Event Mode</InputLabel>
                              <Select
                                  name="event_mode"
                                  value={formData.event_mode}
                                  onChange={handleChange}
                                  error={!!errors["event_mode"]}
                                  helperText={errors["event_mode"]}
                              >
                                  <MenuItem value="online">Online</MenuItem>
                                  <MenuItem value="offline">Offline</MenuItem>
                              </Select>
                              </FormControl>
                          </Grid>

                          {locationFields.map((field) => (
                              <Grid item xs={12} sm={12} key={field.name}>

                                  {

                                  (formData?.event_mode === field?.mode)&& 
                                  <>
                                      <Grid item xs={12} sm={6} key={field.name}>
                                          <FormElement  field={field}  handleChange={handleChange} errors={errors}
                                              formData={formData}/>
                                      </Grid>
                                      </>
                                                                  
                                  }

                              </Grid>
                          ))}
                    
                      </Grid>

                      <Divider sx={dividerSx} />

                      <Typography variant="subtitle1">Host Detail</Typography>

                      <Grid container spacing={2}>

                          {hostFields.map((field) => (
                              <Grid item xs={12} sm={6} key={field.name}>
                              <FormElement  field={field}  handleChange={handleChange} errors={errors} formData={formData}/>
                              </Grid>
                          ))}

                      </Grid>

                      <Divider sx={dividerSx} />
                      
                          {
                            (editEventId)?
                            (
                              <>
                                <Grid item xs={12}>
                                    <Button type="submit" variant="contained" onClick={(e)=>updateevent(e)}fullWidth>
                                        Update Event
                                    </Button>
                                </Grid>
                              
                              </>
                            ):
                            (
                              <>
                                <Grid item xs={12}>
                                    <Button type="submit" variant="contained" onClick={(e)=>handleSubmit(e)}fullWidth>
                                        Create Event
                                    </Button>
                                </Grid>
                              </>
                            )
                          }


                      </Stack>

                  </Grid>

                </form>
            </>
          )
        }

        </Box>        
    </>

  );
};


function FormElement(props){

    // console.log('Form Element ',props);
    const field = props?.field;
    if(!field){
        return ;
    }

    const formData=props.formData;
    const handleChange=props.handleChange;
    const errors=props.errors;
    const multiline=field?.multiline;
    const isMultiline=(multiline)?true:false;
    const rowCount=(multiline)?5:1;
    const type=field.type;

    let derivedValue ='';
    if(type === 'date'){
      const dateValue = formData[field.name];
      if(dateValue){
        const date = new Date(dateValue);
        derivedValue = date.toISOString().split("T")[0];
      }
      
    }else{
      derivedValue =formData[field.name];
    }
    
    const today = new Date().toISOString().split("T")[0];
    return (

        <>
        
            <TextField
                fullWidth
                variant="outlined"
                size="small"
                label={field.label}                
                name={field.name}
                type={field.type}
                value={derivedValue}
                onChange={handleChange}
                multiline={isMultiline}
                rows={rowCount}
                error={!!errors[field.name]}
                helperText={errors[field.name]}
                InputLabelProps={{
                  shrink: true, // Ensures label doesn't overlap the date field
                }}
                inputProps={{
                  ...(field.type === "date" && { min: today }), // Restrict past dates
                  ...(field.type === "number" && { min: 0 }), // Restrict negative numbers
                }}
            />
                        
        
        </>

    );

}

export default EventForm;
