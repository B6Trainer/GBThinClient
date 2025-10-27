import React, { useRef,useState,useEffect } from 'react';
import { SIGNIN_URL,LOGOUT_URL, URI_LOGIN ,URI_DASHBOARD_HOME} from '@appcomponents/api';
import {useAppContext} from '../../AppContext.jsx';
import {SUCCESS_CODE} from '../utils/errorcodes.jsx';
import Webservice from '../api/webservice.jsx';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {useSelector} from 'react-redux'
import {  ArrowBarRight, EnvelopeAtFill, KeyFill } from 'react-bootstrap-icons'
import MessageDisplay from '../common/messagedisplay.jsx';


const compName='LoginScreen';
const LoginScreen = () => {

  const userInfo = useSelector(state => state.userReducer.userSD)
  const {getUserData,clearUserData} = useAppContext();
  const {publicPost,securedPrivatePost} = Webservice();
  
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || URI_DASHBOARD_HOME;

  const userRef = useRef();
  
  
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');


  const [authValue, setAuthValue] = useState('Authenticate');
  const [loginStatus, setLoginStatus] = useState(true);
  

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const clearMessage = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

    const loginVerification = async () => {
      try {
        
        clearMessage();

        // Make a POST request to your authentication endpoint
        const responsedata = await publicPost(SIGNIN_URL,  JSON.stringify({
                                                              email: loginId,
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

            setSuccessMessage('Welcome '+responsedata.respObject.firstname+'! You have logged in');
            setAuthValue('Authentication successful');
            setLoginStatus(false);
           
            navigate(from, { replace: true });

          }else {
            setErrorMessage(responsedata.responseMessage);
            setAuthValue('Authentication Failed');
           
          }
                  

        setPassword('');

      } catch (error) {
        setAuthValue('Authentication Failed');
        console.error('Error during login:', error);
        setErrorMessage('Error occurred during login, Please retry after sometime!');
        setPassword('');
      }
    };

    const verifyCred = async (e) => {
      e.preventDefault();
      console.log(`Logging in with Login id: ${loginId} and password: ${password}`);
      
      // Prevalidation logic before calling the server
      if(loginId==null ||loginId==""){
        setErrorMessage('Email id cannot be empty');
        return;
      }
      
      if(password==null ||password==""){
        setErrorMessage('Password cannot be empty');
        return;
      }
      
      loginVerification();
            
    };


    const fetchData = async () => {

      if(userInfo?.email){

        const displayMessage=`Welcome ${userInfo?.firstName} !
                                <br/>You are logged in.`;

        setLoginStatus(false);

        setSuccessMessage(displayMessage);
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
     // setErrorMessage('');
     console.log(compName+`: Use effect[${loginId} , ${[password]}] initialising..`);
    }, [loginId,password])

    useEffect(() => {
      console.log(compName+": Use effect[userInfo] initialising");
      fetchData();   
    }, [userInfo]);

  return (
    
    <>    
      {console.log(compName+': Rendering  : ')}
      {            
        (
          
          <div className="container-fluid mt-4 pt-2">
            
              
                <h4 className ="m-0 text-uppercase font-weight-bold " style={{ textAlign: 'center' }}>{authValue}</h4>
          
              <hr/>
              <MessageDisplay errorMessage={errorMessage} successMessage={successMessage}/>
                                
              <form onSubmit={verifyCred}  >

                { 

                  (loginStatus)
                  ?
                  (
                  <>
                      <div className="col-lg-12 form-row"    >
                          <div className="col-md-3"></div>
                          <div className="col-md-3">
                              <div className="form-group">                          
                                <EnvelopeAtFill/>
                                <input className="form-control p-3" 
                                    type="text"
                                    id="username"
                                    placeholder="Email id" 
                                    ref={userRef}
                                    autoComplete="off"
                                    onBlur={(e) => setLoginId(e.target.value)}
                                    defaultValue={loginId}
                                    required
                                />
                              </div>
                          </div>
                          <div className="col-md-3">
                              <div className="form-group">
                              <KeyFill/>
                              <input type="password" className="form-control p-3" 
                                      placeholder="Password" required="required"
                                      defaultValue={password} onBlur={(e) => setPassword(e.target.value)}/>
                                  
                              </div>
                          </div>
                          <div className="col-md-3"></div>
                      </div>
                      

                      <div className="col-lg-12 form-row"    >
                          <div className="col-md-3"></div>
                          <div className="col-md-3">
                          <label>                
                                <p>
                                    Need an Account? 
                                    <a href="/signup" className='text-body'> Sign Up </a>                        
                                </p> 
                          </label>
                          </div>
                          <div className="col-md-3">
                          </div>
                          <div className="col-md-3"></div>
                      </div>


                      <div className="col-lg-12 form-row"    >
                          <div className="col-md-3"></div>
                          <div className="col-md-6">
                              <button className='btn btn-primary font-weight-semi-bold px-4' 
                               style={{display: loginStatus, width:"100%"}} onClick={verifyCred}>Login<ArrowBarRight/></button>
                          </div>
                          <div className="col-md-3"></div>
                          
                      </div>
                      


                  </>
                  )
                  :
                  (
                      <>
                        <div className="col-lg-12" style={{justifyContent: 'center'}}>
                          <nav className="navbar navbar-expand-sm p-0" style={{ justifyContent: 'center'}}>
                          <ul className="navbar-nav ml-n2" >
                              <li className="nav-item border-right border-secondary">
                                  <a className="nav-link text-body small" href="/">Home Page</a>
                              </li>
                              <li className="nav-item border-right border-secondary">
                                  <a className="nav-link text-body small" href="/profile">Profile</a>
                              </li>
                              <li className="nav-item border-secondary">
                                  <a className="nav-link text-body small" href="/logout">Logout</a>
                              </li>
                          </ul>
                          </nav>
                      </div>
                      
                      </>
                  )
                      
                }
                  
              </form> 

          </div>
          
        )    
      }
    
    </>
  );
};

export default LoginScreen;
