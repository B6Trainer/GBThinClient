import UserAPI from '@/appcomponents/components/api/userapi.jsx';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes.jsx';
import { useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';


// MUI
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Checkbox from '@mui/material/Checkbox';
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
import LockOpenOutlinedIcon from '@mui/icons-material/LockOpenOutlined';
import LoginIcon from '@mui/icons-material/Login';
import OnlinePredictionIcon from '@mui/icons-material/OnlinePrediction';

// assets
import logo from '@/assets/images/logo/png/gb-logo-color.png';

import { URI_LOGIN } from '@/appcomponents/components/api/URL';

import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import GoogleCaptcha from '@/utils/elements/googlecaptcha';
import SyncIcon from '@mui/icons-material/Sync';
import { Alert, AlertTitle } from '@mui/material';

function ResetPwd(props) {

	const navigate = useNavigate();
	const [registeredEmail, setRegisteredEmail] = useState('');
	const [resetPwdComplete, setResetPwdComplete] = useState(false);	
	const [otpSent, setOtpSent] = useState(false);	
    const {generateOTP,resetPassword} = UserAPI();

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
                const pwdDetails = {
                                    email: registeredEmail,
									otp_type: 'PWD_RESET'                                  
                                    };
                
                const responsedata = await generateOTP(pwdDetails);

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

	const resetPwd = async (password,confpassword,genOTP) => {

        
        try {
              
                if(!password  || password ==''){
					displayToastMessage(ERROR_TOAST,"Password cannot be empty !");
                    return;
                }
				if(!confpassword  || confpassword ==''){
					displayToastMessage(ERROR_TOAST,"Confirm Password cannot be empty !");
                    return;
                }

				if(password !== confpassword ){
					displayToastMessage(ERROR_TOAST,"Password are not matching !");
                    return;
                }

				if(!genOTP  || genOTP ==''){
					displayToastMessage(ERROR_TOAST,"OTP cannot be empty !");
                    return;
                }

	
                const pwdDetails = {
                                    email: registeredEmail,   
									password:  password,
									confpassword: confpassword,
									otp: genOTP                        
                                    };
                
                const responsedata = await resetPassword(pwdDetails);

                if( responsedata.responseCode === SUCCESS_CODE){
					displayToastMessage(SUCCESS_TOAST,"Password reset successful !");
					setResetPwdComplete(true);
					
                }else{
					displayToastMessage(ERROR_TOAST,"Password failed. " + responsedata.responseMessage);

                }


            } catch (error) {

				displayToastMessage(ERROR_TOAST,"Unexpected error - Password reset failed");
                console.error(compName+': Error while Password reset :', error);

            }
    };

	const [captchSuccess, setCaptchaSuccess] = useState(false);
	function captchaCallBack(value) {
		console.log("Captcha value:", value);
		setCaptchaSuccess(value);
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
						<Box component="img" src={logo} width="80%" mx="auto" alt="slim logo" />
						<div>
							<Typography variant="h3" fontWeight="light">
								Password Reset!
							</Typography>
							<Typography variant="body2" color="primary">
								Reset your password by generating a OTP
							</Typography>
						</div>

						<GoogleCaptcha captchaCallBack ={captchaCallBack} />	


						{
							!otpSent && <>
											<Typography variant="body2" color="primary">
												Enter your registered email.
											</Typography>
											<OTPGenForm generateOTP={generateEmailOTP} 
													setRegisteredEmail={setRegisteredEmail}
													captchSuccess={captchSuccess} />
										</> 
						}

						{
							otpSent && 
							<>
								{
									(resetPwdComplete)?
									(<>

										<Alert severity="warning">
											<AlertTitle>Alert!</AlertTitle>
											Your Password has been updated successfully.
											<br/>
											<b> Do not share your password</b>
										</Alert>
									
									</>)
									:
									(<>

									<Typography variant="subtitle1" color="primary">
										Registered email - {registeredEmail}
									</Typography>
									<Typography variant="body2" color="primary">
										Enter your new password and OTP received in mail.
									</Typography>
									<ResetForm resetPassword={resetPwd} generateOTP={generateEmailOTP} 
												captchSuccess={captchSuccess}/>
									
									</>)
									


								}

									
								</> 
						}
						

						<Divider>
							<Chip label="OR" variant="outlined" size="small" />
						</Divider>

						<Link textAlign="center" 
							variant="body2" component={RouterLink}color="tertiary.main"
							onClick={(e) => backtoLogin()}
						>
							Go back to login Page
						</Link>




					</Stack>
				</Card>
		</>

	);
}

function OTPGenForm(props) {

	const [isLoading, setIsLoading] = useState(false);	
	const setRegisteredEmail =props.setRegisteredEmail;
	const captchSuccess = props.captchSuccess;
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
					disabled={(isLoading || !captchSuccess)}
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
					Generate OTP
				</Button>
			</Box>

		</>
	);
}

function ResetForm(props) {

	const captchSuccess = props.captchSuccess;
	const [isLoading, setIsLoading] = useState(false);	
	const [showPassword, setShowPassword] = useState(false);
	const [password, setPassword] = useState('');
	const [confpassword, setConfPassword] = useState('');
	const [genOTP, setGenOTP] = useState('');
	const handleClickShowPassword = () => setShowPassword((show) => !show);

	const [registeredEmail, setRegisteredEmail] = useState('');
	
	const resetPassword =props.resetPassword; 
	const generateOTP =props.generateOTP; 

	const handleSubmit = async (e) => {
		e.preventDefault();
		
		setIsLoading(true);
		resetPassword(password,confpassword,genOTP);
		setIsLoading(false);

	};
	return (
		<>
			<Box onSubmit={handleSubmit} component="form">
				<TextField
					size="small"
					color="primary"
					name="password"
					type={showPassword ? 'text' : 'password'}
					margin="normal"
					label="New Password"
					variant="outlined"
					onBlur={(e) => setPassword(e.target.value)}
					InputProps={{
						startAdornment: (
							<InputAdornment position="start">
								<LockOpenOutlinedIcon />
							</InputAdornment>
						),
					}}
					fullWidth
				/>

				<TextField
					size="small"
					color="primary"
					name="confpassword"
					type={showPassword ? 'text' : 'password'}
					margin="normal"
					label="Confirm Password"
					variant="outlined"
					onBlur={(e) => setConfPassword(e.target.value)}
					InputProps={{
						startAdornment: (
							<InputAdornment position="start">
								<LockOpenOutlinedIcon />
							</InputAdornment>
						),
					}}
					fullWidth
				/>

				<Stack direction="row" justifyContent="space-between">

					<Typography htmlFor="showPassword" variant="caption" component="label">
						<Checkbox
							color="secondary"
							name="showPassword"
							inputProps={{
								'aria-label': 'Mostrar/Ocultar contraseña',
								id: 'showPassword',
							}}
							onClick={handleClickShowPassword}
						/>
						Show password
					</Typography>
				</Stack>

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


				{
					(captchSuccess) &&
					<>
						<Link textAlign="center" 
							variant="body2" component={RouterLink} color="primary.main"
							onClick={generateOTP}
						>
							<SyncIcon fontSize="inherit" /> Generate OTP again.
						</Link>
					</>
				}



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
					disabled={(isLoading || !captchSuccess)}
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
					Reset Password
				</Button>
			</Box>

		</>
	);
}

export default ResetPwd;
