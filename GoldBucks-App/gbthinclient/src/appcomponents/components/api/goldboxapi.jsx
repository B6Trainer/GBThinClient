import * as URL from "./URL.jsx";
import WebserviceGateway from "./webservicegateway.jsx";

const compName='GoldBoxAPI';
const GoldBoxAPI = () => {

    const {sendPrivatePost, sendPublicPost,sendFile,sendFileDownload} = WebserviceGateway();

    const getGoldBox = async (bodyContent) => {       
        return await sendPrivatePost(URL.GBX_GET_GOLDBOX, bodyContent);      
    }

    const getGBXEarnings = async (bodyContent) => {       
        return await sendPrivatePost(URL.GBX_GET_EARNINGS, bodyContent);      
    }

    const createGBX = async (bodyContent) => {       
        return await sendPrivatePost(URL.GBX_CRT_GBX, bodyContent);      
    }

    const upgradeGBX = async (bodyContent) => {       
        return await sendPrivatePost(URL.GBX_UPG_GBX, bodyContent);      
    }
    
    const updateAutoPilot = async (bodyContent) => {       
        return await sendPrivatePost(URL.GBX_UPD_AUTOPILOT, bodyContent);      
    }


    const getGBXPayment = async (bodyContent) => {       
        return await sendPrivatePost(URL.GBX_GET_PAYMENTS, bodyContent);      
    }

    return {
        getGoldBox, createGBX,upgradeGBX,getGBXPayment,getGBXEarnings,        
        updateAutoPilot
        
    };

}
export default GoldBoxAPI;
