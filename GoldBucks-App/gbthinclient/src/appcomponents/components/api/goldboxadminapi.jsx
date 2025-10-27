import * as URL from "./URL.jsx";
import WebserviceGateway from "./webservicegateway.jsx";

const compName='GoldBoxAdminAPI';
const GoldBoxAdminAPI = () => {

    const {sendPrivatePost, sendPublicPost,sendFile,sendFileDownload} = WebserviceGateway();

       const getFailedRewards = async (bodyContent) => {       
           return await sendPrivatePost(URL.GBXA_GET_FAILED_REWARDS, bodyContent);      
       }
       const retryFailedRewards = async (bodyContent) => {       
           return await sendPrivatePost(URL.GBXA_RETRY_FAILED_REWARDS, bodyContent);      
       }

    return {
        getFailedRewards, retryFailedRewards        
    };

}
export default GoldBoxAdminAPI;
