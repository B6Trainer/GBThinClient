import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

// MUI
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
// Icons

// assets
import logo from '@/assets/images/logo/png/gb-logo-color.png';


import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';

import { Alert, AlertTitle } from '@mui/material';


import GoogleCaptcha from '@/utils/elements/googlecaptcha.jsx';
import MatrixPublicAPI from '@appcomponents/api/matrixpublicapi.jsx';
import RegistrationFooterPage from './registrationfooterpage';
import RegistrationPage from './registrationpage';



const compName='JoinAffiliator';
const JoinAffiliator = () => {
  
  const { sponsornode } = useParams();
    
  const {validateSponsorNode} = MatrixPublicAPI();

  const [loginEnabled, setLoginEnabled] = useState(false);  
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

  const fetchData = async () => {    
    console.log(compName+": Fetch data executed for Joining Screen :"+sponsornode);

    
    const requestBody = {
      sponsor_id:sponsornode,
      validate_sponsor_node_id:sponsornode            
    };
    
    const responsedata = await validateSponsorNode( requestBody);
    if( responsedata.responseCode === SUCCESS_CODE){  
      
      if(responsedata.respObject){

        setValidSponsor(true);        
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
              Welcome to Our Affiliator Program!
            </Typography>
            <Typography variant="subtitle2" color="text.tertiary">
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
                        <RegistrationPage userType={'AF'} sponorData={sponorData} displayToastMessage={displayToastMessage}/>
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

                <RegistrationFooterPage/>
               

              </>
            )

          }
            

        </Stack>  
      </Card>
    
    </>
  );
};


export default JoinAffiliator;
