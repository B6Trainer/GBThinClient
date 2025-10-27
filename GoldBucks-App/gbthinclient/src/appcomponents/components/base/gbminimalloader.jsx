import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';
import { appDataActions } from '@apphome/features/slices/appdataslice.jsx';

import GeneralAPI from '@appcomponents/api/generalapi.jsx';

import { setApplicationEnvironment } from '@/utils/appconfig.jsx';


const compName='GBMinimalLoader';
const GBMinimalLoader = () => {
  
  const dispatch = useDispatch();
  const {getPublicData} = GeneralAPI();


  const fetchPublicData = async () => {
  
    const requestBody = {        
      user_ip:'NA' 
    };

    const responsedata = await getPublicData( requestBody);
    if( responsedata.responseCode === SUCCESS_CODE){

      const socialMediaList=responsedata.respObject.social_media_list;
      const generalSettingsList=responsedata.respObject.general_settings_list;
      const pfContent=responsedata.respObject.pf_content_list;
      const matrixPlanSettingsList=responsedata.respObject.mx_plan_settings_list;
      const matrixStats=responsedata.respObject.mx_stats;

      const matrixPlanDetails = matrixPlanSettingsList.reduce((acc, item) => {
        acc[item.key] = item.value;
        return acc;
      }, {});      
      dispatch(appDataActions.matrixPlanUpdate(matrixPlanDetails));

      dispatch(appDataActions.updatePFContentList(pfContent));
      dispatch(appDataActions.updateSMList(socialMediaList));
      dispatch(appDataActions.updateGSList(generalSettingsList));      
      dispatch(appDataActions.matrixStatsUpdate(matrixStats));


      console.log(compName+" Success on fetch Public APP data details. ");

      setApplicationEnvironment(generalSettingsList);



    }else{
      console.log(compName+" Public data detail fetch failed. " + responsedata.responseMessage);
    }


  }

  const fetchData = async () => {
        
    var fetchPublicSuccess= fetchPublicData();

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

export default GBMinimalLoader;
