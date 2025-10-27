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




  const compName='MyEventTickets ';
  const MyEventTickets = (props) => {

    const {formatDateDDMMMYY} = DateUtil();
    const bookedTickets=props?.bookedTicketsList;
    const [expandedRow, setExpandedRow] = useState(null);
    const isMobile = useMediaQuery("(max-width:600px)");
  
    const handleRowClick = (index) => {
      setExpandedRow(expandedRow === index ? null : index);
    };

    let ticketCount = bookedTickets.reduce((total, masterTicket) => {
      return total + masterTicket?.tickets_list.reduce((subTotal, ticket) => {
        return subTotal + (ticket?.size || 0); // Ensure ticket size is valid
      }, 0);
    }, 0);
  
    const mobileFontSize="0.5rem";
    const browserFontSize="0.7rem";
    const displayFontSize=isMobile ? mobileFontSize : browserFontSize;
    return (
      <TableContainer component={Paper} sx={{ padding: 1 }}>
        <Table size="small">
          <TableHead>
            <TableRow >
              <TableCell sx={{ fontSize: displayFontSize }}>
                Booking Number
              </TableCell>
              <TableCell sx={{ fontSize: displayFontSize }}>
                Ticket Number
              </TableCell>
              <TableCell sx={{ fontSize: displayFontSize}}>
                 Participant Name
              </TableCell>
              <TableCell sx={{ fontSize: displayFontSize }}>
                Mobile Number
              </TableCell>
              <TableCell sx={{ fontSize: displayFontSize}}>
                Purchase Date
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bookedTickets.map((masterTicket, index) => (
              masterTicket?.tickets_list.map((ticket, index) => (
              <React.Fragment key={ticket.ticket_number}>
                {/* Master Row */}
                <TableRow 
                  sx={{
                    cursor: "pointer",
                    backgroundColor: "#f1f8e9",
                    "&:hover": { backgroundColor: "#e6ee9c" },
                    fontSize: displayFontSize,
                  }}
                >
                  <TableCell sx={{ fontSize: displayFontSize}}>{masterTicket?.booking_number}</TableCell>
                  <TableCell sx={{ fontSize: displayFontSize }}>{ticket?.ticket_number}</TableCell>
                  <TableCell sx={{ fontSize: displayFontSize }}>{ticket?.p_name}</TableCell>
                  <TableCell sx={{ fontSize: displayFontSize }}>{ticket?.p_mobile_number}</TableCell>
                  <TableCell sx={{ fontSize: displayFontSize }}>{formatDateDDMMMYY(ticket?.createdDate)}</TableCell>
                  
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
              ))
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
  
export default MyEventTickets;
