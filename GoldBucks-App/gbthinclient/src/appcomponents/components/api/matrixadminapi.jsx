import * as URL from "./URL.jsx";

import WebserviceGateway from "./webservicegateway.jsx";

const compName='MatrixAdminAPI';
const MatrixAdminAPI = () => {

    
    const {sendPrivatePost, sendPublicPost,sendFile,sendFileDownload} = WebserviceGateway();

    const getNode = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_AD_GET_NODE, bodyContent);      
    }

    const getAllNodes = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_AD_GET_ALL_NODES, bodyContent);      
    }

    const getNodes = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_AD_GET_NODES, bodyContent);      
    }

    const getTree = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_AD_GET_TREE, bodyContent);      
    }

    const createNode = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_AD_CRT_NODE, bodyContent);      
    }

    const activateNode = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_AD_ACTIVATE_NODE, bodyContent);      
    }

    const topUpNode = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_AD_TOPUP_NODE, bodyContent);      
    }

    const getAdPayment = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_AD_PAYMENTS, bodyContent);      
    }

    const getNodePayment = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_AD_NODEPAYMENTS, bodyContent);      
    }

    const getAdDirects = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_AD_DIRECTS, bodyContent);      
    }

    const getRewardClaimsList = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_MG_GET_CLAIMS, bodyContent);      
    }

    const updRewardClaimsList = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_MG_UPD_CLAIMS_LIST, bodyContent);      
    }

    const updRewardClaims = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_MG_UPD_CLAIMS, bodyContent);      
    }

    const getFailedRewards = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTXA_GET_FAILED_REWARDS, bodyContent);      
    }
    const retryFailedRewards = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTXA_RETRY_FAILED_REWARDS, bodyContent);      
    }

    return {
        getNode, getTree,createNode,getNodes,activateNode,
        topUpNode,getAdPayment,getNodePayment,getAdDirects,
        getAllNodes,getRewardClaimsList,updRewardClaimsList,
        updRewardClaims,getFailedRewards,retryFailedRewards
    };

}
export default MatrixAdminAPI;
