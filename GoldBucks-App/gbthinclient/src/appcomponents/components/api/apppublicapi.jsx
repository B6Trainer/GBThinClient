import * as URL from "./URL.jsx";
import WebserviceGateway from "./webservicegateway.jsx";

const compName='AppPublicAPI';
const AppPublicAPI = () => {

    
    const {sendPublicPost} = WebserviceGateway();

    const validateSponsor = async (bodyContent) => {       
        return await sendPublicPost(URL.VALIDATE_SPONSOR, bodyContent);      
    }

    const registerAccount = async (bodyContent) => {       
        return await sendPublicPost(URL.SIGNUP_URL, bodyContent);      
    }
 
    const getPBPayment = async (bodyContent) => {       
         return await sendPublicPost(URL.GET_PB_PAYMENTS, bodyContent);      
     }

    return {
        validateSponsor,registerAccount,getPBPayment
    }

}
export default AppPublicAPI;
