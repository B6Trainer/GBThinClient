import React, { useRef,useState,useEffect } from 'react';

import { SIGNIN_URL,LOGOUT_URL, URI_LOGIN ,URI_ALL_MEMBER_HOME} from '@appcomponents/api/URL.jsx';
import {useAppContext} from '@/AppContext.jsx';
import Webservice from '@appcomponents/api/webservice.jsx';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {useSelector} from 'react-redux'

import LoginPage from '@/pages/loginPages/login/index.jsx';
import {SUCCESS_CODE} from '@appcomponents/utils/errorcodes.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';


const compName='LoginScreen';
const LoginScreen = () => {

  const userInfo = useSelector(state => state.userReducer.userSD)
  const {getUserData} = useAppContext();
  const {publicPost} = Webservice();
  
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || URI_ALL_MEMBER_HOME;
  const { logindata } = location.state || {};
  
  const useremail =(logindata?.user_email)?logindata?.user_email:'';
  const [loginId, setLoginId] = useState(useremail);
  const [password, setPassword] = useState('');

  const [loginStatus, setLoginStatus] = useState(true);
  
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
        const responsedata = await publicPost(SIGNIN_URL,  JSON.stringify({
                                                              login_type: loginType,
                                                              login_id: loginId,
                                                              password: password,
                                                            })
                                          );
    
          // Check if the login is successful
          if(responsedata.responseCode== SUCCESS_CODE){
          
            var accessToken=responsedata.respObject.access_token;
            var refreshToken=responsedata.respObject.refresh_token;
            var rolesArray=responsedata.respObject.roles_array;
            
            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('refreshToken', refreshToken);
            localStorage.setItem('roles', rolesArray);

            var cahcedData=await getUserData(true);//Appcontext needs to be refreshed after login

            
            displayToastMessage(SUCCESS_TOAST,'Welcome GB Member! You have logged in');

            setLoginStatus(false);
           

            setTimeout(() => {
                navigate(from, { replace: true });
              }, 1500);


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

        setLoginStatus(false);

        displayToastMessage(displayMessage);
      }else{
        setLoginStatus(true);
      }
      console.log(compName+": Fetch data executed for Login Screen");

  }


    useEffect(() => {
        
        console.log(compName+": Use effect[] initialising..");
        fetchData();   

    }, []);

    useEffect(() => {

     console.log(compName+`: Use effect[${loginId} , ${[password]}] initialising..`);
    }, [loginId,password])

    useEffect(() => {
      console.log(compName+": Use effect[userInfo] initialising");
      fetchData();   
    }, [userInfo]);

  return (
    
    <>    
      {console.log(compName+': Rendering  : ')}

      <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

      <LoginPage verifyCred={verifyCred2} setLoginId={setLoginId} 
                 setPassword={setPassword} userEmail={loginId}
                 />
                
    
    </>
  );
};

export default LoginScreen;
