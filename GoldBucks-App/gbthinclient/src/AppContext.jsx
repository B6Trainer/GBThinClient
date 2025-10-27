import { createContext, useContext, useState } from 'react';
import {useDispatch} from 'react-redux'

import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes';
import UserDataService from '@appcomponents/api/userdataservice.jsx';
import {REFRESH_URL} from '@appcomponents/api/URL.jsx'
import { userActions } from '@apphome/features/slices/userslice.jsx'

const AppContext = createContext();

export const DataProvider = ({ children }) => {

  const  USER_DATA_KEY='UserData';

  const dispatch = useDispatch();

  const {getUserInfo} = UserDataService();
  const [cachedUserData, setCachedUserData] = useState({});

  const getUserData = async (forceFetch) => { 
    
    if(!forceFetch){//Byepass the Cache and refresh from backend
      if (cachedUserData[USER_DATA_KEY]) {
        // Data is already in the cache, return it
        return cachedUserData[USER_DATA_KEY];
      }
    }
    

    // If the user data is not in the cache, fetch from API and cache it    
    const responsedata = await getUserInfo(REFRESH_URL);
    
    var userData = null;
    if(responsedata !=null){      
      
      if( responsedata.responseCode === SUCCESS_CODE){
          
          var responseObj=responsedata.respObject;            

          userData = {
            email:responseObj.email,
            firstName:responseObj.firstname,
            lastName:responseObj.lastname,
            mobile:responseObj.mobile,        
            country:responseObj.country,
            nickName:responseObj.nickname,
            roles:responseObj.roles_array,
            sponsor_id:responseObj.sponsor_id ,   
            id:responseObj.id           
            
        };

        cachedUserData[USER_DATA_KEY]=userData;
        
        dispatch(userActions.userSigninSuccess(userData));

        console.log("App Context : User profile loaded : "+responseObj.email,userData);

      }else{
        console.error("App Context : Unable to fetch profile data: ("+ 
                              responsedata.responseCode+") - "+ responsedata.responseMessage);
      }
    }


    return userData;
  };

  const clearUserData = async () => {      
       // Clear UserData from cache
       cachedUserData[USER_DATA_KEY]=[];
       dispatch(userActions.userLogout());      
  }


  return (
    <AppContext.Provider value={{getUserData,clearUserData}}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
