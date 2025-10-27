import * as URL from "./URL.jsx";
import WebserviceGateway from "./webservicegateway.jsx";

const compName='TSUserAPI';
const TSUserAPI = () => {

    
    const {sendPrivatePost, sendPublicPost,sendFile,sendFileDownload} = WebserviceGateway();

    const getPaymentLink = async (bodyContent) => {       
        return await sendPublicPost(URL.TS_PUBGET_PL, bodyContent);      
    }

    const updatePaymentLink = async (bodyContent) => {       
        return await sendPrivatePost(URL.TS_UPD_PL, bodyContent);      
    }

  
    const getMyPaymentLinks = async (bodyContent) => {       
        return await sendPrivatePost(URL.TS_GET_PL_LIST, bodyContent);      
    }

  
    const createPaymentLink = async (bodyContent) => {       
        return await sendPrivatePost(URL.TS_CRT_PL, bodyContent);      
    }


    return {
        getPaymentLink, getMyPaymentLinks,createPaymentLink,updatePaymentLink
    };

}
export default TSUserAPI;
