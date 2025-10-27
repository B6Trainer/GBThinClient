import * as URL from "./URL.jsx";
import WebserviceGateway from "./webservicegateway.jsx";

const compName='MatrixAPI';
const MatrixAPI = () => {

    const {sendPrivatePost, sendPublicPost,sendFile,sendFileDownload} = WebserviceGateway();

    const getNode = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_NODE, bodyContent);      
    }

    const activateWallet = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_ACTIVATE_WALLET, bodyContent);      
    }

    const getWANodeSummary = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_WA_NODE_SUMMARY, bodyContent);      
    }

    const getNodeSummary = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_NODE_SUMMARY, bodyContent);      
    }

    const getNodeEarnings = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_NODE_EARNINGS, bodyContent);      
    }

    const getMyNodes = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_MYNODES, bodyContent);      
    }

    const getMyTree = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_TREE, bodyContent);      
    }

    const getMyGenTree = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_GEN_TREE, bodyContent);      
    }

    const createNode = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_CRT_NODE, bodyContent);      
    }

    const activateNode = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_ACTIVATE_NODE, bodyContent);      
    }

    const topUpNode = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_TOPUP_NODE, bodyContent);      
    }


    
    const approveToken = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_APPROVE_TOKEN, bodyContent);      
    }

    const updateNode = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_UPD_NODE, bodyContent);      
    }

    const updateAutoPilot = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_UPD_AUTOPILOT, bodyContent);      
    }

    const getMyPayment = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_MYPAYMENTS, bodyContent);      
    }

    const getNodePayment = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_NODEPAYMENTS, bodyContent);      
    }

    const getMyDirects = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_MYDIRECTS, bodyContent);      
    }

    const getMyAffiliates = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_MYAFFILIATES, bodyContent);      
    }

    const getNextParentNode = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_NEXTPARENTNODE, bodyContent);      
    }

    const claimReward = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_CLAIM_REWARD, bodyContent);      
    }

    const markReward = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_MARK_REWARD, bodyContent);      
    }

    const redeemReward = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_REDEEM_REWARD, bodyContent);      
    }

    const getClaimRewardsList = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_REWARD_LIST, bodyContent);      
    }

    const getTeamLevels = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_TEAM_LEVELS, bodyContent);      
    }

    return {
        getNode, getMyTree,createNode,getMyNodes,activateNode,
        topUpNode,getMyPayment,getNodePayment,getMyDirects,
        getNextParentNode,getNodeSummary,getWANodeSummary,updateNode,getNodeEarnings,
        claimReward,redeemReward,getClaimRewardsList,markReward,
        approveToken,activateWallet,getMyGenTree,getMyAffiliates,getTeamLevels,
        updateAutoPilot
        
    };

}
export default MatrixAPI;
