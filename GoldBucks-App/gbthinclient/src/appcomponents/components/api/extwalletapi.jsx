import * as URL from "./URL.jsx";
import Web3ServiceGateway from "./axios/web3servicegateway.jsx";


const compName='ExtWalletAPI';
const ExtWalletAPI = () => {
    
    const {sendPrivateApiPost} = Web3ServiceGateway();
    

    const createWallet = async (bodyContent) => {       
        return await sendPrivateApiPost(URL.IM_CRT_WALLET, bodyContent,apiToken);      
    }

    const importWallet = async (bodyContent) => {       
        return await sendPrivateApiPost(URL.IM_IMP_WALLET, bodyContent,apiToken);      
    }

    const getWalletDetail = async (bodyContent) => {       
        return await sendPrivateApiPost(URL.IM_GET_WALLET_DETAIL, bodyContent,apiToken);      
    }

    const transferToken = async (bodyContent) => {       
        return await sendPrivateApiPost(URL.IM_TRANSFER_TOKEN, bodyContent,apiToken);      
    }
 

    return {
        createWallet, importWallet,transferToken,getWalletDetail
    };

}
export default ExtWalletAPI;
