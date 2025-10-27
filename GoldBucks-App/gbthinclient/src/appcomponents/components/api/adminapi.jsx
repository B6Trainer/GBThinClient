import * as URL from "./URL.jsx";
import Webservice from './webservice.jsx';

const compName='AdminAPI';
const AdminAPI = () => {

    const {securedPrivatePost} = Webservice();

    const updateWalletDetails = async (bodyContent) => {       
        return await send(URL.AD_WL_UPD, bodyContent);      
    }

    const fetchWalletDetails = async (bodyContent) => {       
        return await send(URL.AD_WL_GET, bodyContent);      
    }

    const updateSocialMediaDetails = async (bodyContent) => {       
        return await send(URL.AD_SM_UPD, bodyContent);      
    }

    const fetchSocialMediaDetails = async (bodyContent) => {       
        return await send(URL.AD_SM_GET, bodyContent);      
    }

    const updateGenSettingsDetails = async (bodyContent) => {       
        return await send(URL.AD_GS_UPD, bodyContent);      
    }

    const fetchGenSettingsDetails = async (bodyContent) => {       
        return await send(URL.AD_GS_GET, bodyContent);      
    }
    
    const updateAppSettingsDetails = async (bodyContent) => {       
        return await send(URL.AD_AP_UPD, bodyContent);      
    }

    const fetchAppSettingsDetails = async (bodyContent) => {       
        return await send(URL.AD_AP_GET, bodyContent);      
    }

    const getUserList = async (bodyContent) => {       
        return await send(URL.AD_GET_USER_LIST, bodyContent);      
    }

    const updateUserList = async (bodyContent) => {       
        return await send(URL.AD_UPD_USER_LIST, bodyContent);      
    }

    const updateUserRole = async (bodyContent) => {       
        return await send(URL.AD_UPD_USER_ROLE, bodyContent);      
    }

    const send = async (sendUrl,bodyContent) => {
        var jsonBody= JSON.stringify(bodyContent); 
        console.log(`${compName}: Sending API request to pattern: ${sendUrl}`,jsonBody);
        const response = await securedPrivatePost(sendUrl, jsonBody);                
        return response;
    }

    return {
             updateSocialMediaDetails,fetchSocialMediaDetails,
             updateGenSettingsDetails,fetchGenSettingsDetails,
             updateAppSettingsDetails,fetchAppSettingsDetails,
             getUserList,updateUserList,updateUserRole,
             updateWalletDetails,fetchWalletDetails
    };

}
export default AdminAPI;
