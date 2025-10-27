import * as URL from "./URL.jsx";
import WebserviceGateway from "./webservicegateway.jsx";

const compName='GeneralAPI';
const GeneralAPI = () => {

    
    const {sendPrivatePost, sendPublicPost,sendPublicFileDownload} = WebserviceGateway();

    const getGeneralData = async (bodyContent) => {       
        return await sendPrivatePost(URL.GU_GET_GD, bodyContent);      
    }

    const getPublicData = async (bodyContent) => {       
        return await sendPublicPost(URL.GET_APPPUBLIC_DATA, bodyContent);      
    }

    const signUp = async (bodyContent) => {       
        return await sendPublicPost(URL.SIGNUP_URL, bodyContent);      
    }
 
    const createNode = async (bodyContent) => {       
        return await sendPublicPost(URL.CREATE_NODE, bodyContent);      
    }

    const validateJoining = async (bodyContent) => {       
        return await sendPublicPost(URL.VALIDATE_JOINING, bodyContent);      
    }

    const getPaymentDetails = async (bodyContent) => {       
        return await sendPublicPost(URL.GET_PAYMENT_DETAILS, bodyContent);      
    }

    const getHomePageImage = async (bodyContent) => {       
        return await sendPublicFileDownload(URL.GET_HP_IMAGE, bodyContent);      
    }
 

    return {
        getGeneralData,getPublicData,signUp,createNode,validateJoining,getPaymentDetails,
        getHomePageImage
    }

}
export default GeneralAPI;
