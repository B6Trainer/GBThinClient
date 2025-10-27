import React, { useEffect, useState ,useRef} from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx'

import UserDataService from '@appcomponents/api/userdataservice.jsx';
import {REFRESH_URL, URI_LOGIN,URI_ACTIVATE_ACCOUNT} from '@appcomponents/api/URL.jsx'
import {userActions } from '@apphome/features/slices/userslice.jsx'



const compName='UserInfoInitializer';
const UserInfoInitializer=()=> {

    const dispatch = useDispatch();
    const {getUserInfo} = UserDataService();
    const navigate = useNavigate();

    const fetchInitialState = async (dispatch) => {
        
        try {
          const responsedata = await getUserInfo(REFRESH_URL);
      
          if (responsedata != null && responsedata.responseCode === SUCCESS_CODE) {
          
            var responseObj=responsedata.respObject;            

            var userData = {              
              email:responseObj.user_acc.email,
              nick_name:responseObj.user_acc.nickname,
              client_id:responseObj.user_acc.client_id,              
              roles:responseObj.roles_array,
              user_acc:responseObj.user_acc,
              user_pd:responseObj.user_pd                               
            };
      
            dispatch(userActions.userSigninSuccess(userData));
      
            console.log(`${compName} : User profile loaded:`, userData);

            if(responseObj.user_acc?.status !== "A"){
              navigate(`${URI_ACTIVATE_ACCOUNT}/unverified`);
            }

          } else {
            console.error(
                `${compName} : Error loading User profile `,
              responsedata?.responseCode,
              responsedata?.responseMessage
            );

            navigate(URI_LOGIN);
          }
        } catch (error) {
          console.error(`${compName} : Error, Unable to load User profile :`, error);
        }
      };

    useEffect(() => {
      console.log(`${compName} : Use Effect initialising...`);
      fetchInitialState(dispatch);
    }, [dispatch]);
  
    return null; // This component doesn't render anything
}

export default UserInfoInitializer