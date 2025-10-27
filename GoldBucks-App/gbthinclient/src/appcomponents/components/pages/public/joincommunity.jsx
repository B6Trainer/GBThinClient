import { useEffect, useState } from 'react';
import { useNavigate, useParams,Link as RouterLink} from 'react-router-dom';

// MUI
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
// Icons
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import KeyIcon from '@mui/icons-material/Key';
import MarkunreadIcon from '@mui/icons-material/Markunread';

// assets
import logo from '@/assets/images/logo/png/gb-logo-color.png';


import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';

import { Alert, AlertTitle, Link } from '@mui/material';


import GoogleCaptcha from '@/utils/elements/googlecaptcha.jsx';
import AppUtil from '@/utils/helpers/apputils.jsx';
import AppPublicAPI from '@appcomponents/api/apppublicapi.jsx';
import GeneralAPI from '@appcomponents/api/generalapi.jsx';
import MatrixPublicAPI from '@appcomponents/api/matrixpublicapi.jsx';
import { URI_HOME, URI_LOGIN } from '@appcomponents/api/URL.jsx';
import { matrixNodeStatus_DDOptions } from '../../signalsroom/matrix/matrixconfig.jsx';


const compName='JoinCommunity';
const JoinCommunity = () => {

  const navigate = useNavigate();
  const { sponsornode } = useParams();
    
  const {validateSponsorNode} = MatrixPublicAPI();

  const [loginEnabled, setLoginEnabled] = useState(false);
  const [sponornodeD, setSponornodeD] = useState(false);
  const [validSponsor, setValidSponsor] = useState(false);
  const [serverMessage, setServerMessage] = useState(null);
  const [sponorData, setSponorData] = useState();

  const [toggleMessage, setToggleMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [variant, setVariant] = useState('');		// variant could be success, error, warning, info, or default

  const displayToastMessage = (variant, message) => {
    if(variant==null){
      setVariant(null);
      setToastMessage(null);
    }else{
      setVariant(variant);
      setToastMessage(message);
    }    
    setToggleMessage(!toggleMessage);
  };


  function captchaCallBack(value) {
		console.log("Captcha value:", value);
		setLoginEnabled(value);
	}

  const gotoLink = async (uri) => {

		setTimeout(() => {
			navigate(uri);
		}, 100);

	}

  const fetchData = async () => {    
    console.log(compName+": Fetch data executed for Joining Screen :"+sponsornode);

    //const sponornodeD=decrypt(sponsornode);
    const sponornodeD=sponsornode;
    const requestBody = {
      sponsor_id:sponornodeD,
      validate_sponsor_node_id:sponornodeD            
    };
    
    const responsedata = await validateSponsorNode( requestBody);
    if( responsedata.responseCode === SUCCESS_CODE){  
      
      if(responsedata.respObject){

        setValidSponsor(true);
        setSponornodeD(sponornodeD); 
        setSponorData(responsedata.respObject)
        
        
      }else{
        setNodeMessage('Oops ! Something went wrong, Please try after sometime');   
      }

      console.log(compName+": Request succesful.",responsedata);  
    }else{
      //displayToastMessage(ERROR_TOAST,"Request failed: " + responsedata.responseMessage);
      setValidSponsor(false);  
      setServerMessage(responsedata.responseMessage);   

    }

  }

  useEffect(() => {        
    console.log(compName+": Use effect[] initialising..");
    fetchData(); 
  }, [loginEnabled]);

  useEffect(() => {        
      console.log(compName+": Use effect[] initialising..");
      //fetchData(); 
  }, []);


  return (
    
    <>    
      {console.log(compName+': Rendering  : ',sponorData)}

      <Card	elevation={20}
			      sx={{display: 'block',width: {xs: '95%',sm: '450px ',md: '50%',lg: '30%',},}}
		  >

        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} toastType={'FLAT'}/>
      
        <Stack direction="column" spacing={2}>
          <Box component="img" src={logo} width="80%" mx="auto" alt="slim logo" />

          <div>
            <Typography variant="h2" fontWeight="light">
              Welcome!!
            </Typography>
            <Typography variant="subtitle2" color={'black'}>
              Join the community to start your passive income.
            </Typography>
  				</div>

          {
            // (!loginEnabled) && <GoogleCaptcha captchaCallBack ={captchaCallBack}/>
            (!loginEnabled)
            ?
            (
              <>
              <GoogleCaptcha captchaCallBack ={captchaCallBack}/>
              </>
            )
            :
            (
              <>
                {
                  (validSponsor)?
                  (<>
                        <Typography variant="subtitle1" color="text.tertiary">                        
                          {(sponorData?.sponsor_node_id)?`You are sponsored by ${sponorData?.sponsor_node_id}`:''}
                        </Typography>
                        <JoinPage sponorData={sponorData} displayToastMessage={displayToastMessage}/>
                  </>)
                  :
                  (<>
                        <Alert severity="error">	{/* ["error","info","success","warning"]*/}
                          <AlertTitle>Invalid Link</AlertTitle>
                          <Typography variant="body2" color="text.secondary" pb={2}>
                            Please check with your sponsor on the Link validity and retry again.
                          </Typography>    
                          <Typography variant="body2" color="text.secondary" pb={2}>
                            {(serverMessage)?serverMessage:''}
                          </Typography>   
                        </Alert> 
                  </>)
                }
                <Stack direction="row" justifyContent='center' padding={1} spacing={2}>

                  <Link textAlign="center" 
                    variant="body2" component={RouterLink}color="primary.main"					
                    onClick={(e) => gotoLink(URI_HOME)}
                  >
                    Homepage
                  </Link>

                  <Link textAlign="center" 
                    variant="body2" component={RouterLink}color="primary.main"					
                    onClick={(e) => gotoLink(URI_LOGIN)}
                  >
                    Login
                  </Link>


                </Stack>
                

              </>
            )

          }
            

        </Stack>  
      </Card>
    
    </>
  );
};

function JoinPage(props) {

  const displayToastMessage=props.displayToastMessage;
  

	return (

			<Stack direction="column" spacing={2}>              
              <CreateAccountForm sponorData={props.sponorData}                                           
                              displayToastMessage={displayToastMessage}/> 
                            


              <Divider>
                <Chip label="END" variant="outlined" size="small" color="success"/>
              </Divider>		
			</Stack>

	);
}


function CreateAccountForm(props) {

   
  const sponorData  = props.sponorData
  const displayToastMessage=props.displayToastMessage;  
  const {signUp} = GeneralAPI();
  const [web3ReqProcessing, setWeb3ReqProcessing] = useState(false);
  const [accountOpened, setAccountOpened] = useState(false);
	const { getActivationLinkURL} = AppUtil();  

  const [nodeMessage, setNodeMessage] = useState(null);
	
	
  const [formData, setFormData] = useState(sponorData);
  const saveFormData = ( name, value) => {
    console.info(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;    
    saveFormData(name,value)        
  };

  const fetchData = async () => {
    
   // saveFormData('sponsor_id',sponsornode);

	}

  const populateNValidate = () => {
    
    displayToastMessage(null,'');
    
    if(formData.sponsor_id == 0 || !formData.sponsor_id){
      displayToastMessage(ERROR_TOAST,"Sponsor Id is invalid, please recheck the link");
      return false;
    }

    if(formData.sponsor_user_id == 0 || !formData.sponsor_user_id){
      displayToastMessage(ERROR_TOAST,"Sponsor User Id is invalid, please recheck the link");
      return false;
    }


    if(!formData.email || formData?.email == null || formData.email == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Email id ");
      return false;
    }

    if(!formData.password || formData?.password == null || formData.password == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Password");
      return false;
    }

    if(!formData.nickname || formData?.nickname == null || formData.nickname == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Nick Name ");
      return false;
    }

    // if(!formData.email || formData?.email == null || formData.email == ''){
    //   displayToastMessage(ERROR_TOAST,"Please enter a valid Email id ");
    //   return false;
    // }



    return true;
  }


  const createAccount = async (e) => {
        
    e.preventDefault();   
    setWeb3ReqProcessing(true);
    if(populateNValidate()){

      const baseUrl = getActivationLinkURL();

      const requestBody = {
          
        sponsor_user_id:formData?.sponsor_user_id,   
        sponsor_node_id:formData?.sponsor_node_id, 
        base_url: baseUrl,

        email: formData?.email,                                                 
        nickname: formData?.nickname,
        password: formData?.password,


      };
      
      const responsedata = await signUp( requestBody);
  
      if( responsedata.responseCode === SUCCESS_CODE){  
                           
        if(responsedata.respObject){
          displayToastMessage(SUCCESS_TOAST,responsedata.responseMessage);    
          displayToastMessage(SUCCESS_TOAST,'Congratulations !! Registration successful');              
          
          setAccountOpened(true);
          // setTimeout(() => {
          //   navigate(URI_LOGIN);
          // }, 4000);

          
        }else{
          setNodeMessage('Oops ! Something went wrong, Please try after sometime');   
        }

        console.log(compName+": Request succesful.",responsedata);  
      }else{
        displayToastMessage(ERROR_TOAST,"Request failed: " + responsedata.responseMessage);
        setNodeMessage('Error while creating the account! '+responsedata.responseMessage);   
      }


    }
    setWeb3ReqProcessing(false);

  };
  
 
  useEffect(() => {    
    console.log(compName+" CreateAccountForm : Use effect[] initialising");   
    fetchData();   
  }, []);

  const [emailError, setEmailError] = useState('');
  const [nickNameError, setNickNameError] = useState('');

  const validateEmail = (email) => {
    // Regular expression for validating email format
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);

  };

  
  const handleEmailChange = (e) => {
    const { name, value } = e.target; 
    if(validateEmail(value)){
    //if(true){
      saveFormData(name,value)  ;
      setEmailError('');      
    }else{
      setEmailError('Invalid email address');
      //displayToastMessage(ERROR_TOAST,"Please enter a valid Email id ");
    }   
    
  };



  
  const handleNickNameChange = (e) => {
    const { name, value } = e.target; 

    // Regular expression to allow only alphabets and positive numbers
    const regex = /^[a-zA-Z0-9]*$/;

    // If the value matches the regex and is at least 3 characters long, update the inputValue
    if (regex.test(value)) {
      if (value.length >= 3 || value.length === 0) {
        saveFormData(name,value)  ;
        setNickNameError('');  // Clear any previous error message
      } else {
        setNickNameError('Nickname must be at least 3 characters long.');
      }
    } else {
      setNickNameError('Only alphabets and positive numbers are allowed.');
    }
    
  };


	return (
		<Box component="form">
			{console.log(compName+': CreateNodeForm: Rendering  : ',formData)}


      {
        (accountOpened)?
        (
          <>
                    <Typography variant="body1" >
                        Congratulations!! 
                        <Typography variant="subtitle1" >
                        Your account has been registered successfully.
                    </Typography> 
                    </Typography> 

                    <Typography variant="body1" >
                      Verification mail has been sent to {formData?.email}<br/>
                      Please verify and activate your account.
                    </Typography> 

          </>
        )
        :
        (
          <>
                <>

                    <Typography variant="body1" >
                        Enter an email address to register.
                    </Typography> 

                    <TextField size="small" color="primary" autoFocus name="email" label="Email id" 
                      margin="normal" variant="outlined" autoComplete="off" fullWidth				
                      onBlur={(e) => handleEmailChange(e)}
                      error={!!emailError} // Set error state based on validation
                      helperText={emailError} // Show error message if validation fails
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <MarkunreadIcon />
                          </InputAdornment>
                        ),
                      }}
                    />

                    <TextField size="small" color="primary" name="nickname" label="Nick Name" 
                      margin="normal" variant="outlined" autoComplete="off" fullWidth				
                      onBlur={(e) => handleNickNameChange(e)}
                      error={!!nickNameError} // Set error state based on validation
                      helperText={nickNameError} // Show error message if validation fails
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <AccountBoxIcon />
                          </InputAdornment>
                        ),
                      }}
                    />

                    <TextField size="small" color="primary"  name="password" label="Password" 
                      margin="normal" variant="outlined" autoComplete="off" fullWidth		type="password"		
                      onBlur={(e) => handleFieldChange(e)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <KeyIcon />
                          </InputAdornment>
                        ),
                      }}
                    />


                    
                    <Button
                          sx={{
                            mt: 2,
                            color: 'primary.contrastText',
                            ' &:not(:disabled)': {
                              background: (theme) =>
                                `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                            },
                            '&:hover': {
                              background: (theme) =>
                                `linear-gradient(90deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
                            },
                          }}

                          type="submit"  variant="contained" disabled={web3ReqProcessing}
                          endIcon={
                            web3ReqProcessing ? (
                              <CircularProgress color="secondary" size={25} sx={{my: 'auto',}}/>
                            ) : (
                              <FlightTakeoffIcon />
                            )
                          }
                          fullWidth
                          color="primary"
                          onClick={(e) => createAccount(e)}
                        >
                            {(web3ReqProcessing) ? 'Registering... Creating an account for you' :'Register'}
                    </Button>

                      
                </>
          </>
        )
      }

		</Box>
	);
}


export default JoinCommunity;
