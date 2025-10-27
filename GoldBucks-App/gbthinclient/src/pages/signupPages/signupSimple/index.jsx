import { useState } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';

// MUI
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
// Icons
import LoginIcon from '@mui/icons-material/Login';

// assets
import logo from '@/assets/images/logo/png/logo-color.png';
import GeneralAPI from '@/appcomponents/components/api/generalapi';
import { URI_ACCOUNT_SETTINGS, URI_LOGIN } from '@/appcomponents/components/api/URL';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import { ERROR_TOAST,SUCCESS_TOAST,WARNING_TOAST,INFO_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import GoogleCaptcha from '@/utils/elements/googlecaptcha';

const compName='SignupPage';
function SignupPage() {

	const { sponsorid } = useParams();
    const {signUp} = GeneralAPI();	
	const navigate = useNavigate();

	const USER_REGEX = /^[A-z][A-z0-9-_]{1,23}$/;
	const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%.]).{8,24}$/;
	
	const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');		// variant could be success, error, warning, info, or default
  

	const displayToastMessage = (variant, message) => {
		if(variant==null){
			setVariant('');
			setToastMessage('');				  
		}else{
			setVariant(variant);
			setToastMessage(message);
		}
	  setToggleMessage(!toggleMessage);
	};


	const [signUpData, setSignUpData] = useState({});

  
    const saveFormData = ( name, value) => {
	  console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
      setSignUpData((prevSignUpData) => ({
      ...prevSignUpData,[name]: value,
      })); 
  
    };

	const saveData = (e) => {

		e.preventDefault();
		saveFormData(e.target.name, e.target.value);
	
	  };
	
	const register = async (e) => {
       
		e.preventDefault();
        // var pwd=signUpData.password ;  
        // var matchPwd=signUpData.confpassword ;  
        // var validPwd=(pwdRef.current.getValidPwd) ?pwdRef.current.getValidPwd():false;  
        // const v1 = USER_REGEX.test(signUpData.firstname);
        // const v2 = PWD_REGEX.test(pwd);
        // if (!v1 || !v2 || !validPwd) {
        //     setErrorMessage("Invalid Signup details");
        //     return;
        // }

		if(!signUpData?.email || signUpData?.email == null){
			displayToastMessage(ERROR_TOAST,'Email cannot be empty: '); 
			return;
		}

		if(!signUpData?.firstname || signUpData?.firstname == null || signUpData?.firstname == ''){
			displayToastMessage(ERROR_TOAST,'First Name cannot be empty'); 
			return;
		}

		if(!signUpData?.lastname || signUpData?.lastname == null || signUpData?.lastname == null){
			displayToastMessage(ERROR_TOAST,'Last Name cannot be empty'); 
			return;
		}
		if(!signUpData?.password || signUpData?.password == null || signUpData?.password == null){
			displayToastMessage(ERROR_TOAST,'Password cannot be empty'); 
			return;
		}
		if(!signUpData?.confpassword || signUpData?.confpassword == null || signUpData?.confpassword == null){
			displayToastMessage(ERROR_TOAST,'Confirm Password cannot be empty'); 
			return;
		}

		if(signUpData?.password !== signUpData?.confpassword ){
			displayToastMessage(ERROR_TOAST,'Password and Confirm password dont match'); 
			return;
		}


        try {

            const signupDetails = {
                firstname: signUpData.firstname, 
                lastname: signUpData.lastname, 
                password: signUpData.password ,
                confpassword: signUpData.confpassword,
                email: signUpData.email  ,
                sponsor_id:sponsorid                               
            };

            const responsedata = await signUp( signupDetails);
            if(responsedata.responseCode== SUCCESS_CODE){
                //setSuccessMessage(responsedata.responseMessage+' Please login');  
				displayToastMessage(SUCCESS_TOAST,'Sign up successful, loggin .. ');              
                
				setTimeout(() => {
					navigate(URI_ACCOUNT_SETTINGS);
				}, 1000);

            }else {
				displayToastMessage(ERROR_TOAST,'Registration failed : '+responsedata.responseMessage);              
            }
            
        } catch (err) {
                     
            if (!err?.response) {
				displayToastMessage(ERROR_TOAST,'No Server Response : ');                  
            } else if (err.response?.status === 409) {
				displayToastMessage(ERROR_TOAST,'Username Taken ');                  
            } else {
				displayToastMessage(ERROR_TOAST,'Registration Failed, Plese try after sometime ');                  
            }
            
        }
    }

	const [captchaValid, setCaptchaValid] = useState(false);
	function captchaCallBack(value) {
		console.log("Captcha value:", value);
		setCaptchaValid(value);
	}


	return (

		<>
		      <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
			  <Card
					elevation={20}
					sx={{
						display: 'block',
						width: {
							xs: '95%',
							sm: '450px ',
							md: '50%',
							lg: '30%',
						},
					}}
					hover={false}
				>
					<Stack direction="column" spacing={3}>
						<Box component="img" src={logo} width="80%" mx="auto" alt="slim logo" />
						<div>
							<Typography variant="h1" fontWeight="light">
								Get Started!
							</Typography>
							<Typography variant="body2" color="textSecondary">
								It&#39;s free to signup and only takes a minute.
							</Typography>
						</div>

						{
							(sponsorid) &&
								<Typography variant="body2" color="textSecondary">
									Sponsor Id: {sponsorid}
								</Typography>
							
						}

						<GoogleCaptcha captchaCallBack ={captchaCallBack}/>

						{
						(captchaValid) &&
						<>
							<SignupForm sponsorid={sponsorid} saveFormData={saveData} register={register}/>
							<Typography>
								Already have an account?{' '}
								<Link to={URI_LOGIN} component={RouterLink}>
									Sign In
								</Link>
							</Typography>
						</>
						}

						
					</Stack>
				</Card>
		
		</>

	);
}

function SignupForm(props) {

	const saveFormData  =props.saveFormData;
	const register  =props.register;

	const navigate = useNavigate();
	const [isLoading, setIsLoading] = useState(false);


	const handleSubmit = async (e) => {
		e.preventDefault();		
		setIsLoading(true);
		await register(e);
		
		setTimeout(() => {
			setIsLoading(false);
			//navigate(URI_ACCOUNT_SETTINGS);
		}, 1000);
	};

	return (
		<form onSubmit={handleSubmit}>
			
			<TextField color="primary" name="email" label="Email" margin="normal" variant="outlined" fullWidth 
			  onChange={saveFormData}/>
			<TextField color="primary" name="firstname" label="First Name" margin="normal" variant="outlined" fullWidth 
			 onChange={saveFormData}/>
			<TextField color="primary" name="lastname" label="Last Name" margin="normal" variant="outlined" fullWidth 
			 onChange={saveFormData}/>			
			<TextField color="primary" name="password" type="password" margin="normal" label="Password" variant="outlined" fullWidth
			 onChange={saveFormData}/>
			<TextField color="primary" name="confpassword" type="password" margin="normal" label="Confirm Password" variant="outlined" fullWidth
			 onChange={saveFormData}/>

			<Button
				sx={{
					mt: 2,
					textTransform: 'uppercase',
					color: 'primary.contrastText',
					' &:not(:disabled)': {
						background: (theme) =>
							`linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.tertiary.main} 100%)`,
					},
					'&:hover': {
						background: (theme) =>
							`linear-gradient(90deg, ${theme.palette.primary.dark} 0%, ${theme.palette.tertiary.dark} 100%)`,
					},
				}}
				type="submit"
				variant="contained"
				disabled={isLoading}
				onClick={handleSubmit}
				endIcon={
					isLoading ? (
						<CircularProgress
							color="secondary"
							size={25}
							sx={{
								my: 'auto',
							}}
						/>
					) : (
						<LoginIcon />
					)
				}
				fullWidth
				color="primary"
			>
				Sign Up
			</Button>
		</form>
	);
}

export default SignupPage;
