import * as URL from "./URL.jsx";

import WebserviceGateway from "./webservicegateway.jsx";

const compName='EventManagementAPI';
const EventManagementAPI = () => {

    
    const {sendPrivatePost, sendPublicPost,sendFile,sendFileDownload} = WebserviceGateway();

    const getEventsList = async (bodyContent) => {       
        return await sendPrivatePost(URL.ETM_GET_EVENTS_LIST, bodyContent);      
    }

    const getMyEventsList = async (bodyContent) => {       
        return await sendPrivatePost(URL.ETM_GET_MY_EVENTS_LIST, bodyContent);      
    }

    const getEventDetail = async (bodyContent) => {       
        return await sendPrivatePost(URL.ETM_GET_EVENT_DETAILS, bodyContent);      
    }

    const getEventEditDetail = async (bodyContent) => {       
        return await sendPrivatePost(URL.ETM_GET_EVENT_EDIT_DETAILS, bodyContent);      
    }

    const bookETMTickets = async (bodyContent) => {       
        return await sendPrivatePost(URL.ETM_BOOK_ETM_TICKETS, bodyContent);      
    }

    const getMyETMTickets = async (bodyContent) => {       
        return await sendPrivatePost(URL.ETM_GETMY_ETM_TICKETS, bodyContent);      
    }

    const getMyEventTickets = async (bodyContent) => {       
        return await sendPrivatePost(URL.ETM_GETMYEVENT_ETM_TICKETS, bodyContent);      
    }


    const getBookingDetails = async (bodyContent) => {       
        return await sendPrivatePost(URL.ETM_GET_BOOKING_DETAILS, bodyContent);      
    }

    const createETMEvent = async (bodyContent) => {       
        return await sendPrivatePost(URL.ETM_CREATE_ETM_EVENT, bodyContent);      
    }

    const updateETMEvent = async (bodyContent) => {       
        return await sendPrivatePost(URL.ETM_UPDATE_ETM_EVENT, bodyContent);      
    }

    const updateEventImage = async (bodyContent) => {       
        
        return await sendFile(URL.ETM_UPDATE_EVENT_IMAGE, bodyContent);    
    }

    return {
        getEventsList,getEventDetail,bookETMTickets,getMyETMTickets,createETMEvent,
        getBookingDetails,getMyEventsList,getEventEditDetail,updateETMEvent,
        getMyEventTickets,updateEventImage
    };

}
export default EventManagementAPI;
