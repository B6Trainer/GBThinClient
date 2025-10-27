import * as URL from "./URL.jsx";
import Web3ServiceGateway from "./axios/web3servicegateway.jsx";
import WebServiceGateway from "./webservicegateway.jsx";

const compName='WalletAPI';
const WalletAPI = () => {
    
    const {sendPrivatePost} = Web3ServiceGateway();
    const {sendPrivatePost : sendCorePost} = WebServiceGateway();

    const createWallet = async (bodyContent) => {       
        return await sendCorePost(URL.IM_CRT_WALLET, bodyContent);      
    }

    const importWallet = async (bodyContent) => {       
        return await sendCorePost(URL.IM_IMP_WALLET, bodyContent);      
    }

    const sendPrivateKey = async (bodyContent) => {       
        return await sendCorePost(URL.IM_SEND_PRIVATE_KEY, bodyContent);      
    }

    const updatePrimaryWallet = async (bodyContent) => {       
        return await sendCorePost(URL.IM_UPD_PRIMARYWALLET, bodyContent);      
    }

    const getPrimaryWallet = async (bodyContent) => {       
        return await sendCorePost(URL.IM_GET_PRIMARY_WALLET, bodyContent);      
    }


    const updateWallet = async (bodyContent) => {       
        return await sendCorePost(URL.IM_UPD_WALLET, bodyContent);      
    }

    const getWalletList = async (bodyContent) => {       
        return await sendCorePost(URL.IM_GETLIST_WALLET, bodyContent);      
    }

    const getWalletDetail = async (bodyContent) => {       
        return await sendCorePost(URL.IM_GET_WALLET_DETAIL, bodyContent);      
    }

    const transferToken = async (bodyContent) => {       
        return await sendCorePost(URL.IM_TRANSFER_TOKEN, bodyContent);      
    }

    const transferGBUSD = async (bodyContent) => {       
        return await sendCorePost(URL.IM_TRANSFER_GBUSD, bodyContent);      
    }

    const transferGBToken = async (bodyContent) => {       
        return await sendCorePost(URL.IM_TRANSFER_GB_TOKEN, bodyContent);      
    }

    const transactGoldToken = async (bodyContent) => {       
        return await sendCorePost(URL.IM_TRANSACT_GOLD_TOKEN, bodyContent);      
    }
  
    const generateWalletTransferOTP = async (bodyContent) => {       
        return await sendCorePost(URL.IM_GENERATE_WL_TRANFER_OTP, bodyContent);      
    }

    const getGoldRate = async (bodyContent) => {       
        return await sendCorePost(URL.IM_GET_GOLD_RATE, bodyContent);      
    }
    

    return {
        createWallet, importWallet,getWalletList,updateWallet,
        transferToken,getWalletDetail,updatePrimaryWallet,sendPrivateKey,
        transferGBUSD,transferGBToken,getPrimaryWallet,generateWalletTransferOTP,
        transactGoldToken,getGoldRate
    };

}
export default WalletAPI;
