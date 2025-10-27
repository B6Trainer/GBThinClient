import UserAPI from '@/appcomponents/components/api/userapi.jsx';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes.jsx';
import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';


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

// assets

import logo from '@/assets/images/logo/png/gb-logo-color.png';

import { URI_LOGIN } from '@/appcomponents/components/api/URL';

import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import SyncIcon from '@mui/icons-material/Sync';
import { Alert, AlertTitle } from '@mui/material';

function AccountActivation(props) {

	const navigate = useNavigate();
	const [registeredEmail, setRegisteredEmail] = useState('');
	const [activationComplete, setActivationComplete] = useState(false);	
	const [otpSent, setOtpSent] = useState(false);	
    const {generateOTP,activateAccount} = UserAPI();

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


	const generateEmailOTP = async () => {

        
        try {
              

                if(!registeredEmail  || registeredEmail ==''){
                    //setErrorMessage("Please fill the mandatory fields!!");
					displayToastMessage(ERROR_TOAST,"Please enter a valid registered email !");
                    return;
                }

				//setRegisteredEmail(email);
                const otpRequest = {
                                    email: registeredEmail,    
									otp_type: 'SIGNUP'                                 
                                    };
                
                const responsedata = await generateOTP(otpRequest);

                if( responsedata.responseCode === SUCCESS_CODE){
					displayToastMessage(SUCCESS_TOAST,"OTP generated successfully!");
					setOtpSent(true);
                }else{
					displayToastMessage(ERROR_TOAST,"OTP generation failed. " + responsedata.responseMessage);

                }


            } catch (error) {

				displayToastMessage(ERROR_TOAST,"Unexpected error - OTP generation failed");
                console.error(compName+': Error while OTP generation :', error);

            }
    };

	const activateMyAccount = async (genOTP) => {
        
        try {
              
				if(!genOTP  || genOTP ==''){
					displayToastMessage(ERROR_TOAST,"OTP cannot be empty !");
                    return;
                }

	
                const activateRequest = {
                                    email: registeredEmail,   
									otp: genOTP                        
                                    };
                
                const responsedata = await activateAccount(activateRequest);

                if( responsedata.responseCode === SUCCESS_CODE){
					displayToastMessage(SUCCESS_TOAST,"Account activation successful !");					
					setActivationComplete(true);

					displayToastMessage(SUCCESS_TOAST,'Activation successful, Redirecting to login page .. ');
					setTimeout(() => {
						navigate(URI_LOGIN);
					  }, 4000);
					
                }else{
					displayToastMessage(ERROR_TOAST,"Account activation failed. " + responsedata.responseMessage);

                }


            } catch (error) {

				displayToastMessage(ERROR_TOAST,"Unexpected error - Account activation failed");
                console.error(compName+': Error while Account activation :', error);

            }
    };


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
						<Box component="img" src={logo} width="80%" mx="auto" alt="slim logo" />
						<div>
							<Typography variant="h2" fontWeight="light">
								Account Activation!
							</Typography>
							<Typography variant="body2" color="textSecondary">
								Activate your account with the OTP received.
							</Typography>
						</div>



						{
								 <>
											<Typography variant="body2" >
												Enter your registered email.
											</Typography>
											<OTPGenForm generateOTP={generateEmailOTP} 
													setRegisteredEmail={setRegisteredEmail} />
										</> 
						}

						{
							
							<>
								{
									(activationComplete)?
									(<>

										<Alert severity="info">
											<AlertTitle>Alert!</AlertTitle>
											Your account has been activated successfully.
											<br/>
											<b> Please login and complete the account setting</b>
										</Alert>
									
									</>)
									:
									(<>


									<Typography variant="body2" >
										Enter the OTP received in mail.
									</Typography>
									<ActivationForm activateMyAccount={activateMyAccount} generateOTP={generateEmailOTP} />
									
									</>)
									


								}

									
								</> 
						}
						

						<Divider>
							<Chip label="OR" variant="outlined" size="small" />
						</Divider>

						<Link textAlign="center" 
							variant="body2" component={RouterLink} color="primary.main"
							onClick={(e) => backtoLogin()}
						>
							Go back to login Page
						</Link>

				
						{/* <Button variant="outlined" fullWidth color="primary" to={URI_SIGNUP} component={RouterLink}>
							Sign Up
						</Button> */}

						<Divider sx={{my: 1,}}/>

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
								<AccountCircleIcon />
							</InputAdornment>
						),
					}}
				/>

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

export default AccountActivation;
