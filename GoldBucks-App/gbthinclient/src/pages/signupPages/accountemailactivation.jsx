import { useState,useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';

// MUI
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
// Icons
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LoginIcon from '@mui/icons-material/Login';
import OnlinePredictionIcon from '@mui/icons-material/OnlinePrediction';
import MarkunreadIcon from '@mui/icons-material/Markunread';
// assets

import logo from '@/assets/images/logo/png/gb-logo-color.png';

import { URI_HOME, URI_LOGIN } from '@/appcomponents/components/api/URL';
import UserAPI from '@/appcomponents/components/api/userapi.jsx';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes.jsx';

import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import SyncIcon from '@mui/icons-material/Sync';
import { Alert, AlertTitle } from '@mui/material';
import GoogleCaptcha from '@/utils/elements/googlecaptcha';
import BlinkingElement from '@/utils/elements/BlinkingElement';
import AppUtil from '@/utils/helpers/apputils';

const compName='AccountEmailActivation: ';
function AccountEmailActivation(props) {

	const { verifycode } = useParams();
	const navigate = useNavigate();

	const [loginEnabled, setLoginEnabled] = useState();
	const [registeredEmail, setRegisteredEmail] = useState('');
	const [activationComplete, setActivationComplete] = useState(false);	
	const [otpSent, setOtpSent] = useState(false);	
    const {generateVerifyEmail,activateAccount} = UserAPI();
	const { getActivationLinkURL} = AppUtil();  

	const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
 
	const displayToastMessage = (variant, message) => {
		if(variant == null){
			setVariant(null);
			setToastMessage('');
		}else{
			setVariant(variant);
			setToastMessage(message);
		}		
		setToggleMessage(!toggleMessage);
	};

	const backtoLogin = async () => {

		setTimeout(() => {
			navigate(URI_LOGIN);
		}, 100);

	}

	useEffect(() => {        
		console.log(compName+": Use effect[loginEnabled] initialising..");

	}, [loginEnabled]);

	const generateEmailOTP = async () => {
        
        try {
              
                if(!registeredEmail  || registeredEmail ==''){
                    //setErrorMessage("Please fill the mandatory fields!!");
					displayToastMessage(ERROR_TOAST,"Please enter a valid registered email !");
                    return;
                }
				const baseUrl = getActivationLinkURL();

				//setRegisteredEmail(email);
                const verifyEmailRequest = {
                                    email: registeredEmail,    
									otp_type: 'SIGNUP',
									base_url: baseUrl                                 
                                    };
                
                const responsedata = await generateVerifyEmail(verifyEmailRequest);

                if( responsedata.responseCode === SUCCESS_CODE){
					displayToastMessage(SUCCESS_TOAST,"Verify email generated successfully!");
					setOtpSent(true);
                }else{
					displayToastMessage(ERROR_TOAST,"Verify email generation failed. " + responsedata.responseMessage);

                }


            } catch (error) {

				displayToastMessage(ERROR_TOAST,"Unexpected error - OTP generation failed");
                console.error(compName+': Error while OTP generation :', error);

            }
    };

	const activateMyAccount = async () => {
        
        try {
              
				if(!verifycode  || verifycode ==''){
					displayToastMessage(ERROR_TOAST,"OTP cannot be empty !");
                    return;
                }

	
                const activateRequest = {
                                    email: registeredEmail,   
									otp: verifycode                        
                                    };
                
                const responsedata = await activateAccount(activateRequest);

                if( responsedata.responseCode === SUCCESS_CODE){
					displayToastMessage(SUCCESS_TOAST,"Account activation successful !");					
					setActivationComplete(true);

					const userEmail = responsedata?.respObject?.user_email
					displayToastMessage(SUCCESS_TOAST,'Activation successful, Redirecting to login page .. ');
					const data = {
						user_email: userEmail,
					  };

					setTimeout(() => {
						navigate(URI_LOGIN , { state: { logindata: data } });
					  }, 4000);
					
                }else{
					displayToastMessage(ERROR_TOAST,"Account activation failed. " + responsedata.responseMessage);

                }


            } catch (error) {

				displayToastMessage(ERROR_TOAST,"Unexpected error - Account activation failed");
                console.error(compName+': Error while Account activation :', error);

            }
    };

	function captchaCallBack(value) {
		console.log("Captcha value:", value);
		setLoginEnabled(value);
		if(verifycode !== 'unverified'){
			activateMyAccount(); 
		}
		
	}
	
	const gotoHome = async () => {

		setTimeout(() => {
			navigate(URI_HOME);
		}, 100);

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
				>
					<Stack direction="column" spacing={2}>
						<Box component="img" src={logo} width="80%" mx="auto" alt="logo" />
						<div>
							<Typography variant="h2" fontWeight="light">
								Account Activation!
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
								(verifycode)?
								(<>

									{
										(activationComplete)?
										(<>

											<Alert severity="info">
												<AlertTitle>Success!</AlertTitle>
													Your account has been activated successfully.
												<br/>
												<b> Please login and create your the node</b>
											</Alert>
										
										</>)
										:
										(<>
											
											<BlinkingElement>

												<Alert severity="warning">
													<AlertTitle>Account is not active!</AlertTitle>

												</Alert>

											</BlinkingElement>


											<>
											<Typography variant="subtitle1" color="textprimary">
												<b> Please complete the email verification sent to your registered email.</b>
											</Typography>

											<Divider>
												<Chip label="OR" variant="outlined" size="small" />
											</Divider>
											<Typography variant="subtitle1" color="textprimary">
												<b> Regenerate verification link with your registered email.</b>
											</Typography>


											<OTPGenForm generateOTP={generateEmailOTP} 
														setRegisteredEmail={setRegisteredEmail} />
											</> 
										
										</>)
										


									}

								</>)
								:
								(<>
										<Alert severity="error">	{/* ["error","info","success","warning"]*/}
										<AlertTitle>Invalid Link</AlertTitle>

										</Alert> 
										<>
											<Typography variant="body2" >
												Unable to activate account? Please regenerate the email verification link.
											</Typography>
											<OTPGenForm generateOTP={generateEmailOTP} 
													setRegisteredEmail={setRegisteredEmail} />
										</> 
								</>)
								}
							</>
							)

						}

						

						<Divider>
							<Chip label="OR" variant="outlined" size="small" />
						</Divider>



						<Stack direction="row" padding={1} spacing={2}>

							<Link textAlign="center" 
								variant="body2" component={RouterLink} color="primary.light"
								onClick={(e) => backtoLogin()}
							>
								Go back to login Page
							</Link>

							
							<Link textAlign="center" 
								variant="body2" component={RouterLink}color="primary.light"					
								onClick={(e) => gotoHome()}
							>
								Goto Homepage
							</Link>

						</Stack>

					</Stack>
				</Card>
		</>

	);
}

function OTPGenForm(props) {

	const [isLoading, setIsLoading] = useState(false);	
	const setRegisteredEmail =props.setRegisteredEmail;
	
	const generateOTP =props.generateOTP; 

	const handleSubmit = async (e) => {
		e.preventDefault();
		
		setIsLoading(true);
		generateOTP();
		setIsLoading(false);

	};
	return (
		<>
			<Box onSubmit={handleSubmit} component="form">
				<TextField
					size="small" color="primary" autoFocus
					name="email" label="Registered Email" margin="normal"
					variant="outlined" autoComplete="off" fullWidth
					//defaultValue={'heloo there'}
					onBlur={(e) => setRegisteredEmail(e.target.value)}
					InputProps={{
						startAdornment: (
							<InputAdornment position="start">
								<MarkunreadIcon />
							</InputAdornment>
						),
					}}
				/>

				{/* <Link textAlign="center" 
							variant="body2" component={RouterLink} color="primary.main"
							onClick={generateOTP}
				>
					<SyncIcon fontSize="inherit" /> Generate verification email again.
				</Link> */}

				<Button
					sx={{
						mt: 2,
						color: 'primary.contrastText',
						' &:not(:disabled)': {
							background: (theme) =>
								`linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
						},
						'&:hover': {
							background: (theme) =>
								`linear-gradient(90deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
						},
					}}
					type="submit" 
					variant="contained"
					disabled={isLoading}
					onClick={(e) => handleSubmit(e)}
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
					Generate verification email again.
				</Button>

			</Box>

		</>
	);
}

function ActivationForm(props) {

	const [isLoading, setIsLoading] = useState(false);		
	const [genOTP, setGenOTP] = useState('');	
	
	const activateMyAccount =props.activateMyAccount; 
	const generateOTP =props.generateOTP; 

	const handleSubmit = async (e) => {
		e.preventDefault();
		
		setIsLoading(true);
		activateMyAccount(genOTP);
		setIsLoading(false);

	};
	return (
		<>
			<Box onSubmit={handleSubmit} component="form">
						

				<TextField
					size="small"
					color="primary"
					name="otp"
					type='text'
					margin="normal"
					label="OTP"
					variant="outlined"
					onBlur={(e) => setGenOTP(e.target.value)}
					InputProps={{
						startAdornment: (
							<InputAdornment position="start">
								<OnlinePredictionIcon />
							</InputAdornment>
						),
					}}
					fullWidth
				/>

				<Link textAlign="center" 
							variant="body2" component={RouterLink} color="primary.main"
							onClick={generateOTP}
				>
					<SyncIcon fontSize="inherit" /> Generate OTP again.
				</Link>


				<Button
					sx={{
						mt: 2,
						color: 'primary.contrastText',
						' &:not(:disabled)': {
							background: (theme) =>
								`linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
						},
						'&:hover': {
							background: (theme) =>
								`linear-gradient(90deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
						},
					}}
					type="submit" 
					variant="contained"
					disabled={isLoading}
					onClick={(e) => handleSubmit(e)}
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
					Activate Account
				</Button>
			</Box>

		</>
	);
}

export default AccountEmailActivation;
