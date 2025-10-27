import * as URL from "./URL.jsx";

import WebserviceGateway from "./webservicegateway.jsx";

const compName='MatrixPublicAPI';
const MatrixPublicAPI = () => {

    
    const {sendPrivatePost, sendPublicPost,sendFile,sendFileDownload} = WebserviceGateway();



    const getPBPayment = async (bodyContent) => {       
        return await sendPublicPost(URL.MTX_GET_PB_PAYMENTS, bodyContent);      
    }


    const getPBDirects = async (bodyContent) => {       
        return await sendPublicPost(URL.MTX_GET_AD_DIRECTS, bodyContent);      
    }

    const getNodeSummary = async (bodyContent) => {       
        return await sendPublicPost(URL.MTX_GET_PB_NODE_SUMMARY, bodyContent);      
    }

    const getNodeEarnings = async (bodyContent) => {       
        return await sendPublicPost(URL.MTX_GET_PB_NODE_EARNINGS, bodyContent);      
    }

    const getNodeEarningsList = async (bodyContent) => {       
        return await sendPublicPost(URL.MTX_GET_PB_NODE_EARNINGS_LIST, bodyContent);      
    }

    const getNodeTeam = async (bodyContent) => {       
        return await sendPublicPost(URL.MTX_GET_PB_NODE_TEAM, bodyContent);      
    }

    const getParentLevels = async (bodyContent) => {       
        return await sendPublicPost(URL.MTX_GET_PARENT_LEVELS, bodyContent);      
    }



    const validateSponsorNode = async (bodyContent) => {       
        return await sendPublicPost(URL.MTX_VALIDATE_SPONSOR_NODE, bodyContent);      
    }



    return {
        getPBDirects,getPBPayment,getNodeSummary,getNodeEarnings,getNodeEarningsList,
        getNodeTeam,validateSponsorNode,getParentLevels
    };

}
export default MatrixPublicAPI;
