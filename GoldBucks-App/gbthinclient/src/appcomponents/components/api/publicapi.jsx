import * as URL from "./URL.jsx";
import Webservice from './webservice.jsx';
import WebserviceGateway from "./webservicegateway.jsx";

const compName='PublicAPI';
const PublicAPI = () => {

    const {securedPrivatePost} = Webservice();
    const {sendPrivatePost, sendPublicPost,sendFile,sendFileDownload} = WebserviceGateway();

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

    const getUserList = async (bodyContent) => {       
        return await send(URL.AD_GET_USER_LIST, bodyContent);      
    }

    const updateUserList = async (bodyContent) => {       
        return await send(URL.AD_UPD_USER_LIST, bodyContent);      
    }

    const updateUserRole = async (bodyContent) => {       
        return await send(URL.AD_UPD_USER_ROLE, bodyContent);      
    }

    const downloadPFfile = async (bodyContent) => {       
        return await sendFileDownload(URL.DL_PF_CONTENT, bodyContent);      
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
             getUserList,updateUserList,updateUserRole,downloadPFfile
    };

}
export default PublicAPI;
