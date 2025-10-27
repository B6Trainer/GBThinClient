import * as URL from "./URL.jsx";

import WebserviceGateway from "./webservicegateway.jsx";

const compName='MatrixFPAPI';
const MatrixFPAPI = () => {

    
    const {sendPrivatePost, sendPublicPost,sendFile,sendFileDownload} = WebserviceGateway();

    const getFPComNodes = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_FP_COMNODES, bodyContent);      
    }

    const getSFPNodes = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_SFP_NODES, bodyContent);      
    }

    const getSFPRevenue = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTX_GET_SFP_REVENUE, bodyContent);      
    }

    const updateNode = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTXFP_UPD_NODE, bodyContent);      
    }

    const activateFranchisee = async (bodyContent) => {       
        return await sendPrivatePost(URL.MTXFP_ACTIVATE_FPNODE, bodyContent);      
    }

    return {
        getFPComNodes,getSFPNodes,getSFPRevenue,updateNode,activateFranchisee
    };

}
export default MatrixFPAPI;
