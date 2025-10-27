import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { setApplicationEnvironment } from '@/utils/appconfig.jsx'
import GeneralAPI from '@appcomponents/api/generalapi.jsx'
import MatrixAPI from '@appcomponents/api/matrixapi.jsx'
import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx'
import { appDataActions } from '@apphome/features/slices/appdataslice.jsx'; //'../../../features/slices/appdataslice.jsx'
import { clientDataActions } from '@apphome/features/slices/clientdataslice.jsx'
import { userActions } from '@apphome/features/slices/userslice.jsx'
import Web3Config from '../web3/web3config.jsx'
import UserInfoInitializer from './userinfoinitializer.jsx'

const compName='GBBaseLoader';
const GBBaseLoader = () => {
  
  const dispatch = useDispatch();
  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const {getGeneralData,getPublicData} = GeneralAPI();
  const {getChainAllData} = Web3Config();

  const {getMyNodes} = MatrixAPI();
    
  //const { fetchWeb3Data } = useContext(Web3Context);

  
  const fetchData = async () => {
 
    var fetchPublicSuccess= fetchPublicData();
    if(fetchPublicSuccess){

      var fetchSuccess= await fetchUserAppData();
      if(fetchSuccess){
        fetchUserMatrixData();
      }

    }



  }

  const fetchPublicData = async () => {
  
    const requestBody = {        
      user_ip:'NA' 
    };

    const responsedata = await getPublicData( requestBody);
    if( responsedata.responseCode === SUCCESS_CODE){

      const socialMediaList=responsedata.respObject.social_media_list;
      const generalSettingsList=responsedata.respObject.general_settings_list;
      //const appSettingsList=responsedata.respObject.app_settings_list;
      const matrixPlanSettingsList=responsedata.respObject.mx_plan_settings_list;
            
      dispatch(appDataActions.updateSMList(socialMediaList));
      dispatch(appDataActions.updateGSList(generalSettingsList));
      //dispatch(appDataActions.updateAppList(appSettingsList));
      //dispatch(appDataActions.updateChainList(chainDetails));

      
      const matrixPlanDetails = matrixPlanSettingsList.reduce((acc, item) => {
        acc[item.key] = item.value;
        return acc;
      }, {});      
      dispatch(appDataActions.matrixPlanUpdate(matrixPlanDetails));
      console.log(compName+" Success on fetching App Public data. ");

      setApplicationEnvironment(generalSettingsList);

    }else{
      console.error(compName+" App Public data fetch failed. " + responsedata.responseMessage);
      return false;
    }
    
    return true;

  }

  const fetchUserMatrixData = async () => {
    console.log(compName+": Fetching Matrix data of the user");
      
    if( userInfo?.email === undefined || userInfo?.email === null){
      console.warn(compName+": Unable to fetch Matrix data as User not logged in. ");        
    }else{

      var requestBody ={ 
        email:userInfo?.email,
        wallet_address:walletInfo?.walletAddress,                
      }
  
      const responsedata = await getMyNodes( requestBody);
      if( responsedata.responseCode === SUCCESS_CODE){
    
        const userMatrixInfo=responsedata.respObject.nodes_list;
        console.log(compName+" Member nodes: ",userMatrixInfo);
        dispatch(userActions.userMatrixUpdate(userMatrixInfo));

        const fpNodes=responsedata.respObject.fp_nodes_list;
        console.log(compName+" Franchisee nodes: ",fpNodes);
        dispatch(userActions.userFPNodesUpdate(fpNodes));

      }else{
        console.error(compName+" Matrix data fetch failed. " + responsedata.responseMessage);
      }
    }

    
    dispatch(userActions.matrixPlanUpdate(getChainAllData()));


  }

  const fetchUserAppData = async () => {
  
    if(userInfo?.email !=null){

      console.log(compName+": Fetching User App data ");

      const requestBody = {        
        email: userInfo.email
      };
  
        const responsedata = await getGeneralData( requestBody);
        if( responsedata.responseCode === SUCCESS_CODE){

          const walletCache=responsedata.respObject.walletDefList;
          const walletList=responsedata.respObject.walletList;
          
          const bankAccountList=responsedata.respObject.bank_account_list;
          const cryptoAccountList=responsedata.respObject.crypto_account_list;

          dispatch(appDataActions.updateWalletDefList(walletCache));
          
          dispatch(clientDataActions.updateWalletList(walletList));
          dispatch(clientDataActions.updateBankAccountList(bankAccountList));
          dispatch(clientDataActions.updateCryptoAccountList(cryptoAccountList));

          console.log(compName+" Success on fetching User App data. ");
          console.log(compName+" Wallet accounts: ",walletList);
          console.log(compName+" Bank Acconts: ",bankAccountList);
          console.log(compName+" Crypto Acconts: ",cryptoAccountList);

        }else{
          console.error(compName+"  User App data fetch failed. " + responsedata.responseMessage);
        }

  
    }else{  
      console.error(compName+": User not logged in, Unable to fetch User App data. ");          
      return false;
    }
   
    return true;
  }


  
  useEffect(() => {
      console.log(compName+": Use effect[] initialising");
      fetchData();   
  }, []);

  useEffect(() => {
    console.log(compName+": Use effect[userInfo] initialising");    
    fetchUserMatrixData();    
  }, [userInfo]);

  useEffect(() => {
    console.log(compName+": Use effect[walletInfo] initialising");
    fetchUserMatrixData();   
  }, [walletInfo]);

  return (
    <>
     <UserInfoInitializer/>

    </>
  );
}

export default GBBaseLoader;
