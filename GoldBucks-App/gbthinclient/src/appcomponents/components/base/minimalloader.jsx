import React, { useEffect, useState ,useContext} from 'react'
import {useSelector,useDispatch} from 'react-redux'

import {appDataActions} from  '@apphome/features/slices/appdataslice.jsx';
import {userActions } from '@apphome/features/slices/userslice.jsx'
import {SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';

import GeneralAPI from '@appcomponents/api/generalapi.jsx';

import { setApplicationEnvironment } from '@/utils/appconfig.jsx';
import { Web3Context } from '../web3/web3provider';


const compName='MinimalLoader';
const MinimalLoader = () => {
  
  const dispatch = useDispatch();
  const {getPublicData} = GeneralAPI();


  const { fetchWeb3Data } = useContext(Web3Context);

  const fetchPublicData = async () => {
  
    const requestBody = {        
      user_ip:'NA' 
    };

    const responsedata = await getPublicData( requestBody);
    if( responsedata.responseCode === SUCCESS_CODE){

      const socialMediaList=responsedata.respObject.social_media_list;
      const generalSettingsList=responsedata.respObject.general_settings_list;
      //const appSettingsList=responsedata.respObject.app_settings_list;
      const chainSettingsList=responsedata.respObject.chain_settings_list;

      if(chainSettingsList){
        const chainDetails = chainSettingsList.reduce((acc, item) => {
          acc[item.key] = item.value;
          return acc;
        }, {});
        dispatch(appDataActions.updateChainList(chainDetails));              
        dispatch(userActions.matrixPlanUpdate(chainDetails));
      }


      dispatch(appDataActions.updateSMList(socialMediaList));
      dispatch(appDataActions.updateGSList(generalSettingsList));
      //dispatch(appDataActions.updateAppList(appSettingsList));


      console.log(compName+" Success on fetch Public APP data details. ");

      setApplicationEnvironment(generalSettingsList);



    }else{
      console.log(compName+" Public data detail fetch failed. " + responsedata.responseMessage);
    }


  }

  const fetchData = async () => {
    
    
    var fetchPublicSuccess= fetchPublicData();
    if(fetchPublicSuccess){
      //Fetch the wallet connection details
      fetchWeb3Data();       

    }

  }
  
  useEffect(() => {
      console.log(compName+": Use effect[] initialising");
      fetchData();   
  }, []);



  return (
    <>

    </>
  );
}

export default MinimalLoader;
