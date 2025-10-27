import React, { useState ,useEffect} from 'react';
import {useSelector,useDispatch} from 'react-redux';
import CryptoJS from 'crypto-js';
import { TC_HOST } from '@/utils/appconfig';

import { URI_ACTIVATE_ACCOUNT, URI_JOIN, URI_JOIN_AFFLIATOR, URI_JOIN_FRANCHISEE, URI_PAYMENT ,GET_EVENT_IMAGE} from "@/appcomponents/components/api/URL";
import { HOST_URL } from '@/utils/appconfig';

const compName='AppUtil';
const AppUtil = () => {

  const appGeneralSettingList=useSelector(state => state.appdataReducer.generalSettingListSD);
  
  console.log(compName+`: App Setting data`,appGeneralSettingList);

  const GOOGLE_CAPTCHA_KEY='GC_KEY';
  const ENCODER_KEY='ENCODER_KEY';
  const CAPTCHA_ENABLED='CPTC_ENABLED';
  const WEB3_API_KEY='WEB3_API_KEY';
  const JOIN_LINK='JOIN_LINK';
  const SUPPORT_BOT_URL='SUPPORT_BOT_URL';
    
  const [appSettingData, setAppSettingData] = useState({ });
  const saveFormData = ( name, value) => {
      console.log(`${compName}: Saving AppConfig -- Name:'${name}' Value:'${value}' `);
      setAppSettingData((prevSelItem) => ({
      ...prevSelItem,[name]: value,
      })); 
  };





  const getAppData = (key) => {
    if (!Array.isArray(appGeneralSettingList)) {
      console.error(compName+" appSettingList is not an array");
      return undefined;
    }
  
    // Log the array for inspection
    console.log(compName+" Searching for key in appSettingList", appGeneralSettingList);
  
    const foundItem = appGeneralSettingList.find(item => item.key === key);
    return foundItem ? foundItem.value : undefined; // Return value or undefined if not found
  };

  const getSupportBotURL = () => {        
    return getAppData(SUPPORT_BOT_URL);  
  };

  const getEncoderKey = () => {        
    return getAppData(ENCODER_KEY);  
  };

  const getJoiningLink = () => {        
    return getAppData(JOIN_LINK);  
  };

  const getWeb3Key = () => {        
    return '1234';//getAppData(WEB3_API_KEY);  
  };

  // const getAppData = (key) => {     
  //   const envValue =appSettingData?.[key] ;
  //   return envValue;  
  // };
  
  const getGoogleCaptchaKey = () => {    
    var enableValue= getAppData(CAPTCHA_ENABLED);
    var enableCaptcha= (enableValue === 'YES' || enableValue === 'yes'
            || enableValue === 'Y' ||enableValue === 'y'
    )    
    return (enableCaptcha)?getAppData(GOOGLE_CAPTCHA_KEY):undefined;  
  };

  const isCaptchaEnabled = () => {       
    var enableValue= getAppData(CAPTCHA_ENABLED);
    return (enableValue === 'YES' || enableValue === 'yes'
            || enableValue === 'Y' ||enableValue === 'y'
    );  
  };

  const generateNodeReferral = (nodeId) => {
  
    const encryptedId=  encrypt(nodeId.toString());
    const refURL =`${TC_HOST}/${encryptedId}`;  
    return refURL;
  
  };

  const generateAccountReferral = (accountId) => {
  
    const encryptedId=  encrypt(accountId.toString());
    const refURL =`${TC_HOST}${URI_JOIN}/${encryptedId}`;  
    return refURL;
  
  };

  const generateSimpleAccountReferral = (accountId) => {
      
    const refURL =`${TC_HOST}${URI_JOIN}/${accountId}`;  
    return refURL;
  
  };


  const generateSimpleAffliatorReferral = (accountId) => {
      
    const refURL =`${TC_HOST}${URI_JOIN_AFFLIATOR}/${accountId}`;  
    return refURL;
  
  };

  const generateSimpleFranchiseeReferral = (accountId) => {
      
    const refURL =`${TC_HOST}${URI_JOIN_FRANCHISEE}/${accountId}`;  
    return refURL;
  
  };

  const getPaymentLinkURL = () => {
      
    const refURL =`${TC_HOST}${URI_PAYMENT}/`;  
    return refURL;
  
  };

  const getActivationLinkURL = () => {
      
    const refURL =`${TC_HOST}${URI_ACTIVATE_ACCOUNT}/`;  
    return refURL;
  
  };
  


  const encrypt = (value) => {
    const encoderKey=getEncoderKey();
    if(encoderKey){
      const encrypted = CryptoJS.AES.encrypt(value.toString(), encoderKey).toString();
      return base64urlEncode(encrypted);
    }else{
      console.error("Unable to find in appSettingList: "+value);
    }

  };
  
  const decrypt = (encryptedValue) => {


  const encoderKey=getEncoderKey();
    if(encoderKey){
      const encrypted = base64urlDecode(encryptedValue);
      const bytes = CryptoJS.AES.decrypt(encrypted, encoderKey);
      return bytes.toString(CryptoJS.enc.Utf8);
    }
  };

  const shortenString = (url) => {
    if (url && url.length > 30) {
      return `${url.substring(0, 30)}...`;
    }
    return url;  // Return the original string if it's already shorter than or equal to 30 characters
  };

   const getPublicEventImage = (eventId) => {
    let imageSrc=HOST_URL+"/tc/v1"+GET_EVENT_IMAGE+`?etm_id=${eventId}`;

    return imageSrc;  
  };

  return {
    generateNodeReferral,getPaymentLinkURL,getAppData,
    getGoogleCaptchaKey,getEncoderKey,encrypt,decrypt,
    isCaptchaEnabled,generateAccountReferral,shortenString,
    getWeb3Key,getActivationLinkURL,getJoiningLink,generateSimpleAccountReferral,
    getSupportBotURL,generateSimpleAffliatorReferral,generateSimpleFranchiseeReferral,
    getPublicEventImage
  };

}
export default AppUtil;


// URL-safe base64 encoding
const base64urlEncode = (str) => {
  return str.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

// URL-safe base64 decoding
const base64urlDecode = (str) => {
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) {
    str += '=';
  }
  return str;
};



