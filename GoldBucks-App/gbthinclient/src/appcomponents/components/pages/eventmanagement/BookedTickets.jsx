import React, { useState } from "react";
import { Link as RouterLink, useNavigate ,useLocation} from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Collapse,
  Typography,
  Paper,
  Box,
  useMediaQuery,
  Stack,
  Button,
} from "@mui/material";
import DateUtil from "@/utils/helpers/dateutil";
import { URI_ETM_MY_TICKET_DETAIL } from "../../api/URL";




  const compName='BookedTickets ';
  const BookedTickets = (props) => {

    const {formatDateDDMMMYY} = DateUtil();
    const bookedTickets=props?.bookedTicketsList;
    const [expandedRow, setExpandedRow] = useState(null);
    const isMobile = useMediaQuery("(max-width:600px)");
  
    const handleRowClick = (index) => {
      setExpandedRow(expandedRow === index ? null : index);
    };
  
    return (
      <TableContainer component={Paper} sx={{ padding: isMobile ? 1 : 2 }}>
        <Table size="small">
          <TableHead>
            <TableRow >
              <TableCell sx={{ fontSize: isMobile ? "0.5rem" : "1rem" }}>
                Booking Number
              </TableCell>
              <TableCell sx={{ fontSize: isMobile ? "0.5rem" : "1rem" }}>
                Event Name
              </TableCell>
              <TableCell sx={{ fontSize: isMobile ? "0.5rem" : "1rem" }}>
                Date & Time
              </TableCell>
              <TableCell sx={{ fontSize: isMobile ? "0.5rem" : "1rem" }}>
                Host
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookedTickets.map((masterTicket, index) => (
              <React.Fragment key={masterTicket.booking_number}>
                {/* Master Row */}
                <TableRow
                  onClick={() => handleRowClick(index)}
                  sx={{
                    cursor: "pointer",
                    backgroundColor: "#f1f8e9",
                    "&:hover": { backgroundColor: "#e6ee9c" },
                    fontSize: isMobile ? "0.5rem" : "1rem",
                  }}
                >
                  <TableCell sx={{ fontSize: isMobile ? "0.5rem" : "1rem" }}>{masterTicket?.booking_number}</TableCell>
                  <TableCell sx={{ fontSize: isMobile ? "0.5rem" : "1rem" }}>{masterTicket.event_master?.event_name}</TableCell>
                  <TableCell sx={{ fontSize: isMobile ? "0.5rem" : "1rem" }}>
                    {formatDateDDMMMYY(masterTicket.event_master?.event_date)} / {masterTicket.event_master?.event_time_start}
                    </TableCell>
                  <TableCell sx={{ fontSize: isMobile ? "0.5rem" : "1rem" }}>{masterTicket.event_master?.host_name}</TableCell>
                </TableRow>
                {/* Expandable Sub-Row */}
                <TableRow>
                  <TableCell colSpan={4} sx={{ padding: 0 }}>
                    <Collapse
                      in={expandedRow === index}
                      timeout="auto"
                      unmountOnExit
                    >
                      <TicketView masterTicket={masterTicket} isMobile={isMobile}/>

                    </Collapse>
                  </TableCell>
                </TableRow>
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
  };


  function TicketView (props){

    const masterTicket=props.masterTicket;
    const isMobile =props.isMobile;
    const event =masterTicket?.event_master;
    const navigate = useNavigate();

    const viewTicket = async () => {    
        navigate(URI_ETM_MY_TICKET_DETAIL , { state: { 
                                            bookingNumber: masterTicket.booking_number                                        
                                        } });
    }

    return (

      <>
                    <Box
                        sx={{
                          margin: 1,
                          backgroundColor: "#fce4ec",
                          padding: isMobile ? 1 : 2,
                        }}
                      >
                        <Typography
                          variant="subtitle2"
                          gutterBottom
                          sx={{
                            fontSize: isMobile ? "0.5rem" : "0.9rem",
                            fontWeight: "bold",
                          }}
                        >
                          Tickets for Booking #{masterTicket?.booking_number}
                        </Typography>

                        <Stack >
                          
                                <Button variant="contained" onClick={(e)=>viewTicket()} >
                                    View Ticket
                                </Button>
                          
                        </Stack>

                      </Box>
      </>
    );
  }

  function SubTable (props){

    const masterTicket=props.masterTicket;
    const isMobile =props.isMobile;
    return (

      <>
                    <Box
                        sx={{
                          margin: 1,
                          backgroundColor: "#fce4ec",
                          padding: isMobile ? 1 : 2,
                        }}
                      >
                        <Typography
                          variant="subtitle2"
                          gutterBottom
                          sx={{
                            fontSize: isMobile ? "0.5rem" : "0.9rem",
                            fontWeight: "bold",
                          }}
                        >
                          Tickets for Booking #{masterTicket.bookingNumber}
                        </Typography>
                        <Table size="small">
                          <TableHead>
                            <TableRow sx={{ backgroundColor: "#ffebee" }}>
                              <TableCell
                                sx={{ fontSize: isMobile ? "0.5rem" : "0.9rem" }}
                              >
                                Ticket Number
                              </TableCell>
                              <TableCell
                                sx={{ fontSize: isMobile ? "0.5rem" : "0.9rem" }}
                              >
                                Seat
                              </TableCell>
                              <TableCell
                                sx={{ fontSize: isMobile ? "0.5rem" : "0.9rem" }}
                              >
                                Price
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {masterTicket.tickets.map((ticket) => (
                              <TableRow key={ticket.ticketNumber}>
                                <TableCell
                                  sx={{ fontSize: isMobile ? "0.5rem" : "0.9rem" }}
                                >
                                  {ticket.ticketNumber}
                                </TableCell>
                                <TableCell
                                  sx={{ fontSize: isMobile ? "0.5rem" : "0.9rem" }}
                                >
                                  {ticket.seat}
                                </TableCell>
                                <TableCell
                                  sx={{ fontSize: isMobile ? "0.5rem" : "0.9rem" }}
                                >
                                  {ticket.price}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </Box>
      </>
    );
  }
  
export default BookedTickets;
