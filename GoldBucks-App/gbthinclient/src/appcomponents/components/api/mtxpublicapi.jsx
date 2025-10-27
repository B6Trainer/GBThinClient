import * as URL from "./URL.jsx";
import WebserviceGateway from "./webservicegateway.jsx";

const compName='MTXPublicAPI';
const MTXPublicAPI = () => {

    
    const {sendPublicPost} = WebserviceGateway();

    const createNode = async (bodyContent) => {       
        return await sendPublicPost(URL.CREATE_NODE, bodyContent);      
    }

    const validateJoining = async (bodyContent) => {       
        return await sendPublicPost(URL.VALIDATE_JOINING, bodyContent);      
    }

    const getPaymentDetails = async (bodyContent) => {       
        return await sendPublicPost(URL.GET_PAYMENT_DETAILS, bodyContent);      
    }

 

    return {
        createNode,validateJoining,getPaymentDetails
    }

}
export default MTXPublicAPI;
