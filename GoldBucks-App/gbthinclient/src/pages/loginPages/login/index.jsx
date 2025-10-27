import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import ReCAPTCHA from "react-google-recaptcha";
// MUI
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Checkbox from '@mui/material/Checkbox';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';

import Switch from '@mui/material/Switch';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
// Icons
import LockOpenOutlinedIcon from '@mui/icons-material/LockOpenOutlined';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import LoginIcon from '@mui/icons-material/Login';
import EmailIcon from '@mui/icons-material/Email';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import KeyIcon from '@mui/icons-material/Key';

// assets
import logo from '@/assets/images/logo/png/gb-logo-color.png';
import Google from '@/assets/icons/social-google.svg';
import { URI_SIGNUP ,URI_GENOTP,URI_RESETPWD, URI_HOME} from '@/appcomponents/components/api/URL';
import GoogleCaptcha from '@/utils/elements/googlecaptcha';
import { Radio, RadioGroup, FormControlLabel, FormControl, FormLabel } from '@mui/material';


const EmailIdType ='E';
const ClientIdType ='C';
const NodeIdType ='N';

function LoginPage(props) {

	const navigate = useNavigate();
	const userEmail=props.userEmail;
	const verifyCred=props.verifyCred;
	const gotoResetPWD = async () => {

		setTimeout(() => {
			navigate(URI_RESETPWD);
		}, 100);

	}

	const gotoHome = async () => {

		setTimeout(() => {
			navigate(URI_HOME);
		}, 100);

	}


	return (
		<Card		
			className='background-glossy'	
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
				<Box component="img" src={logo} width="80%" mx="auto" alt="slim logo"/>
				<div>
					<Typography variant="h2" fontWeight="light">
						Welcome!
					</Typography>
					<Typography variant="body2" color="primary">
						Login to view your account..
					</Typography>
				</div>


				<LoginForm verifyCred={verifyCred} userEmail={userEmail}/>

				<Divider>
					<Chip label="OR" variant="outlined" size="small" />
				</Divider>

				<Stack direction="row" padding={1} spacing={2}>

				<Link textAlign="center" 
					variant="body2" component={RouterLink}color="primary.main"					
					onClick={(e) => gotoResetPWD()}
				>
					Forgot password?
				</Link>

				
				<Link textAlign="center" 
					variant="body2" component={RouterLink}color="primary.main"					
					onClick={(e) => gotoHome()}
				>
					Goto Homepage
				</Link>

				</Stack>
			</Stack>
		</Card>
	);
}

function LoginForm(props) {
	
	const userEmail=props.userEmail;
	const [isLoading, setIsLoading] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [loginEnabled, setLoginEnabled] = useState(false);
	
	const [loginType, setLoginType] = useState(EmailIdType);
	
	const [emailId, setEmailId] = useState(userEmail || '');
	const [clientId, setClientId] = useState('');
	const [nodeId, setNodeId] = useState('');
	
	const [password, setPassword] = useState('');

	const handleClickShowPassword = () => setShowPassword((show) => !show);

	const handleLoginTypeChange = (event) => {
		setLoginType(event.target.value);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true);

		let loginId = '';
		switch (loginType) {
			case EmailIdType:
				loginId = emailId;
				break;
			case ClientIdType:
				loginId = clientId;
				break;
			case NodeIdType:
				loginId = nodeId;
				break;
			default:
				loginId = '';
		}

		props.verifyCred(loginId,password,loginType);
		setIsLoading(false);

	};

	function captchaCallBack(value) {
		//console.log("Captcha value:", value);
		setLoginEnabled(value);
	}

	return (
		<>
		<Box onSubmit={handleSubmit} component="form">
			<FormControl component="fieldset">
				<FormLabel component="legend">Select Login Type</FormLabel>
				<RadioGroup
					aria-label="login type" name="loginType" value={loginType}
					onChange={handleLoginTypeChange} row // makes the options display horizontally; remove if you prefer vertical
				>
					<FormControlLabel value="E" control={<Radio />} label="Email" />
					<FormControlLabel value="N" control={<Radio />} label="Node ID" />
					<FormControlLabel value="C" control={<Radio />} label="Client ID" />
				</RadioGroup>
			</FormControl>

		{
			(loginType === EmailIdType)
			&&
			<TextField
				size="small" color="primary" autoFocus name="email" label="Email" margin="normal"
				variant="outlined" autoComplete="off" fullWidth
				defaultValue={emailId} onBlur={(e) => setEmailId(e.target.value)}
				InputProps={{
					startAdornment: (
						<InputAdornment position="start">
							<EmailIcon />
						</InputAdornment>
					),
				}}
			/>
		}
		{
			(loginType === ClientIdType)
			&&
			<TextField
				size="small" color="primary" autoFocus name="clientid" label="Client Id" margin="normal"
				variant="outlined" autoComplete="off" fullWidth
				defaultValue={clientId} onBlur={(e) => setClientId(e.target.value)}
				InputProps={{
					startAdornment: (
						<InputAdornment position="start">
							<AccountCircleIcon />
						</InputAdornment>
					),
				}}
			/>
		}

		{
			(loginType === NodeIdType)
			&&
			<TextField
				size="small" color="primary" autoFocus name="nodeid" label="Node Id" margin="normal"
				variant="outlined" autoComplete="off" fullWidth
				defaultValue={nodeId} onBlur={(e) => setNodeId(e.target.value)}
				InputProps={{
					startAdornment: (
						<InputAdornment position="start">
							<AllInclusiveIcon />
						</InputAdornment>
					),
				}}
			/>
		}


			<TextField
				size="small"
				color="primary"
				name="password"
				type={showPassword ? 'text' : 'password'}
				margin="normal"
				label="Password"
				variant="outlined"
				onBlur={(e) => setPassword(e.target.value)}
				InputProps={{
					startAdornment: (
						<InputAdornment position="start">
							<KeyIcon />
						</InputAdornment>
					),
				}}
				fullWidth
			/>
			<Stack direction="row" justifyContent="space-between">
				<Typography htmlFor="showPassword" variant="caption" component="label">
					<Checkbox
						color="primary"
						name="showPassword"
						inputProps={{
							'aria-label': 'Show Password',
							id: 'showPassword',
						}}
						onClick={handleClickShowPassword}
					/>
					Show password
				</Typography>
			</Stack>

			
			<GoogleCaptcha captchaCallBack ={captchaCallBack}/>
			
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
				
				type="submit"  variant="contained"
				disabled={(isLoading || !loginEnabled)}
				endIcon={isLoading ? (
						<CircularProgress
							color="secondary"
							size={25} sx={{my: 'auto',}}
						/>
					) : (
						<LoginIcon />
					)
				}
				fullWidth
				color="primary"
			>
				Log in
			</Button>
		</Box>




				</>
	);
}

export default LoginPage;
