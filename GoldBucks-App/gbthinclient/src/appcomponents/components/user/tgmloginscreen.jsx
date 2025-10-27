import React, { useRef,useState,useEffect } from 'react';
import { useNavigate,useLocation, useParams,Link as RouterLink} from 'react-router-dom';
import {useSelector} from 'react-redux'


import { TGM_SIGNIN_URL, URI_DASHBOARD_HOME} from '@appcomponents/api/URL.jsx';
import {useAppContext} from '@/AppContext.jsx';
import Webservice from '@appcomponents/api/webservice.jsx';

import LoginPage from '@/pages/loginPages/login/index.jsx';
import {SUCCESS_CODE} from '@appcomponents/utils/errorcodes.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import { Alert, AlertTitle } from '@mui/material';


const compName='TgmLoginScreen';
const TgmLoginScreen = () => {

  const {deeplinkkey } = useParams();

  const userInfo = useSelector(state => state.userReducer.userSD)
  const {getUserData} = useAppContext();
  const {publicPost} = Webservice();
  
  const navigate = useNavigate();
  const location = useLocation();
  
  const { logindata } = location.state || {};
  
  const useremail =(logindata?.user_email)?logindata?.user_email:'';
  const [loginId, setLoginId] = useState(useremail);
  const [password, setPassword] = useState('');

  const [loginStatus, setLoginStatus] = useState(false);
  
  const [toggleMessage, setToggleMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [variant, setVariant] = useState('');		// variant could be success, error, warning, info, or default

  const clearMessage = () => {
    setVariant('');
    setToastMessage('');
    setToggleMessage(!toggleMessage);
  };

  const displayToastMessage = (variant, message) => {
    setVariant(variant);
    setToastMessage(message);
    setToggleMessage(!toggleMessage);
  };

    const loginVerification = async (loginId,password,loginType) => {
      try {
        
        //clearMessage();

        // Make a POST request to your authentication endpoint
        const responsedata = await publicPost(TGM_SIGNIN_URL,  JSON.stringify({
                                                              login_type: loginType,
                                                              login_id: loginId,
                                                              password: password,
                                                              deep_link_key: deeplinkkey
                                                            })
                                          );
    
          // Check if the login is successful
          if(responsedata.responseCode== SUCCESS_CODE){
          
            // var accessToken=responsedata.respObject.access_token;
            // var refreshToken=responsedata.respObject.refresh_token;
            // var rolesArray=responsedata.respObject.roles_array;
            
            // localStorage.setItem('accessToken', accessToken);
            // localStorage.setItem('refreshToken', refreshToken);
            // localStorage.setItem('roles', rolesArray);

            // var cahcedData=await getUserData(true);//Appcontext needs to be refreshed after login

            
            displayToastMessage(SUCCESS_TOAST,'Authentication Successful');

            setLoginStatus(true);


          }else {
            displayToastMessage(ERROR_TOAST,responsedata.responseMessage);               
          }
                  
        setPassword('');

      } catch (error) {

        console.error('Error during login:', error);

        displayToastMessage(ERROR_TOAST,'Error occurred during login, Please retry after sometime!');
        setPassword('');
      }
    };



    const verifyCred2 = async (loginId,password,loginType) => {
      
      //console.log(`Logging in with Login id: ${loginId} and password: ${password}`);
      clearMessage();      

      
      // Prevalidation logic before calling the server
      if(loginId==null ||loginId==""){
        displayToastMessage(ERROR_TOAST,'Login id cannot be empty');
        return;
      }
      
      if(password==null ||password==""){
        displayToastMessage(ERROR_TOAST,'Password cannot be empty');
        return;
      }
      
      loginVerification(loginId,password,loginType);
            
    };


  const fetchData = async () => {

      if(userInfo?.email){

        const displayMessage=`Welcome ${userInfo?.nick_name} !
                                <br/>You are logged in.`;

        setLoginStatus(true);

        displayToastMessage(displayMessage);
      }else{
        setLoginStatus(false);
      }
      console.log(compName+": Fetch data executed for Login Screen");

  }


    useEffect(() => {
        
        console.log(compName+": Use effect[] initialising..");
        fetchData();   

    }, []);


    useEffect(() => {
      console.log(compName+": Use effect[userInfo] initialising");
      fetchData();   
    }, [userInfo]);

  return (
    
    <>    
      {console.log(compName+': Rendering  : ',loginStatus)}

      <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

      {
        (loginStatus === true)
        ?
        (
          <>
          						<Alert severity="info">
											<AlertTitle>Success!</AlertTitle>
											  Authentication completed successfully.
											<br/>
											<b> You may close this window and proceed with Telegram</b>
										</Alert>
          </>
        )
        :
        (
          <>
            <LoginPage verifyCred={verifyCred2} setLoginId={setLoginId} 
                      setPassword={setPassword} userEmail={loginId}  />          
          </>
        )
      }

                
    
    </>
  );
};

export default TgmLoginScreen;
