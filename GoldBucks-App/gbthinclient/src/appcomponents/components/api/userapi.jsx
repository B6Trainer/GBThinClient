import * as URL from "./URL.jsx";
import Webservice from './webservice.jsx';
import WebserviceGateway from "./webservicegateway.jsx";

const compName='UserAPI';
const UserAPI = () => {
    
    const {sendPrivatePost, sendPublicPost,sendFile,sendFileDownload} = WebserviceGateway();

    const generateOTP = async (bodyContent) => {       
        return await sendPublicPost(URL.GEN_OTP, bodyContent);      
    }

    const generateVerifyEmail = async (bodyContent) => {       
        return await sendPublicPost(URL.GEN_VERIFY_EMAIL, bodyContent);      
    }

    const resetPassword = async (bodyContent) => {       
        return await sendPublicPost(URL.RESET_PWD, bodyContent);      
    }

    const activateAccount = async (bodyContent) => {       
        return await sendPublicPost(URL.ACC_ACTIVATE, bodyContent);      
    }

    const getUserPD = async (bodyContent) => {       
        return await sendPrivatePost(URL.USER_GET_UPD, bodyContent);      
    }

    const updateUserPD = async (bodyContent) => {       
        return await sendPrivatePost(URL.USER_UPD_UPD, bodyContent);      
    }

    const getUserAccount = async (bodyContent) => {       
        return await sendPrivatePost(URL.USER_GET_UACC, bodyContent);      
    }

    const updateUserAccount = async (bodyContent) => {       
        return await sendPrivatePost(URL.USER_UPD_UACC, bodyContent);      
    }

    const uploadKYCfile = async (bodyContent) => {       
        return await sendFile(URL.KYC_UPLOAD_URL, bodyContent);      
    }

    const downloadKYCfile = async (bodyContent) => {       
        return await sendFileDownload(URL.KYC_FILE_DL_URL, bodyContent);      
    }

    const getKYCList = async (bodyContent) => {       
        return await sendPrivatePost(URL.KYC_LIST_GET_URL, bodyContent);      
    }

    const getAllKYCList = async (bodyContent) => {       
        return await sendPrivatePost(URL.KYC_LIST_GETALL_URL, bodyContent);      
    }

    const updateKYC = async (bodyContent) => {       
        return await sendPrivatePost(URL.KYC_UPDT_URL, bodyContent);      
    }

    // const staAccountTXNGet = async (bodyContent) => {       
    //     return await sendPrivatePost(URL.SLF_TXN_GET, bodyContent);      
    // }

    const getBankAccountList = async (bodyContent) => {       
        return await sendPrivatePost(URL.BANK_ACC_LIST_GET_URL, bodyContent);      
    }

    const updBankAccount = async (bodyContent) => {       
        return await sendPrivatePost(URL.BANK_ACC_UPD_URL, bodyContent);      
    }

    const getCryptoAccountList = async (bodyContent) => {       
        return await sendPrivatePost(URL.CRYPTO_ACC_LIST_GET_URL, bodyContent);      
    }

    const updCryptoAccount = async (bodyContent) => {       
        return await sendPrivatePost(URL.CRYPTO_ACC_UPD_URL, bodyContent);      
    }

    const modifyPassword = async (bodyContent) => {       
        return await sendPrivatePost(URL.CHANGE_PWD_URL, bodyContent);      
    }

    const Logout = async (bodyContent) => {       
        return await sendPrivatePost(URL.LOGOUT_URL, bodyContent);      
    }



    return {
        uploadKYCfile,downloadKYCfile,getKYCList,updateKYC,
        getBankAccountList,updBankAccount,getCryptoAccountList,updCryptoAccount,
        modifyPassword,getUserPD,updateUserPD,Logout,updateUserAccount,getUserAccount,
        getAllKYCList,generateOTP,resetPassword,activateAccount,generateVerifyEmail
    };

}
export default UserAPI;
