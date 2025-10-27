import { useState } from 'react';
import { Link as RouterLink, useNavigate ,useLocation} from 'react-router-dom';

import {useSelector} from 'react-redux'

import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Link from '@mui/material/Link';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';

import logo from '@/assets/images/logo/png/gb-logo-color.png';

import HomeIcon from '@mui/icons-material/Home';
import LogoutIcon from '@mui/icons-material/Logout';
import { URI_ALL_MEMBER_HOME, URI_DASHBOARD_HOME, URI_HOME, URI_LOGIN, URI_LOGOUT } from '@/appcomponents/components/api/URL';
import UserAPI from '@/appcomponents/components/api/userapi.jsx';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay';

import { ERROR_TOAST,SUCCESS_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import { useAppContext } from '@/AppContext';

const compName='LogOut';
function LogOut() {

	const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');		// variant could be success, error, warning, info, or default
  
	const clearMessage = () => {
	  setVariant('');
	  setToastMessage('');
	  setToggleMessage(!toggleMessage);
	};
  
	const displayToastMessage = (variant, message) => {
		if(variant ==null){
			setVariant('');
			setToastMessage('');

		}else{
			setVariant(variant);
			setToastMessage(message);
			setToggleMessage(!toggleMessage);
		}

	};

	return (
			<>
      			<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
				  <Container>

					<Card elevation={20} type="none" variant="elevation" sx={{ my: 6 }}>
						<Grid
							container
							spacing={0}
							sx={{
								minHeight: 500,
							}}
						>
							<Grid item xs={12} sm={12} md={6} lg={6}>
								<Box
									py={8}
									px={{
										xs: 2,
										md: 8,
									}}
									sx={{ display: 'grid', placeItems: 'center', height: '100%' }}
								>
									<Stack direction="column" spacing={5} justifyContent="space-between" height="100%">
										<div>
											<Typography variant="h1" fontWeight="medium">
												Do you want to logout!
											</Typography>
											<Typography variant="body2" color="textSecondary">
												Click below to log out
											</Typography>
										</div>

										<LogoutForm displayToastMessage={displayToastMessage}/>


									</Stack>
								</Box>
							</Grid>
							<Grid item xs={12} sm={12} md={6} lg={6}>
								<Stack
									className='background-gradient'
									direction="column"
									justifyContent="space-between"
									height="100%"
									width="100%"
									color="primary.light"
									p="10%"
									spacing={3}
								>
									<Box
										component="img"
										src={logo}
										alt="slim logo"
										sx={{
											mx: 'auto',
											width: { xs: '100%', sm: '70%' },
											objectFit: 'contain',
											borderBottom: 1,
											borderColor: 'secondary.main',
										}}
									/>

									<Typography variant="body2" >
									Thank you for being part of the Gold revolution with us! 
									We're constantly improving and innovating to enhance your experience in the Gold Investment space. 
									Your participation helps shape a secure and dynamic financial future. 
									We look forward to seeing you back soon to explore the latest advancements and opportunities. 
									Stay tuned and continue being a part of this exciting journey!
									</Typography>
									{/* <Typography color="primary.contrastText">OR ADDRESS:</Typography>
									<Typography variant="body2" color="inherit">
										Ayala Center, Cebu Business Park, Cebu City, Cebu, Philippines 6000
									</Typography> */}
								</Stack>
							</Grid>
						</Grid>
					</Card>
					</Container>
			</>

	);
}



function LogoutForm(props) {

	const userInfo = useSelector(state => state.userReducer.userSD)
	const displayToastMessage=props.displayToastMessage;
	const {Logout} = UserAPI();
	const navigate = useNavigate();
	const {clearUserData} = useAppContext();

	const location = useLocation();
	const from = location.state?.from?.pathname || URI_HOME;

	const [isLoading, setIsLoading] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();

		setIsLoading(true);
		logout();
		setTimeout(() => {
			setIsLoading(false);
			navigate(URI_HOME);
		}, 1000);
	};

	const logout = async () => {
      
		try {
  
			const responsedata = await Logout({
												email: userInfo?.email
											});
  
			if(responsedata.responseCode== SUCCESS_CODE){
			  
			  localStorage.removeItem('accessToken');
			  localStorage.removeItem('refreshToken');
			  localStorage.removeItem('roles');
  
			  await clearUserData();
			  
			  displayToastMessage(SUCCESS_TOAST,'Logged out successfully');         

  
			}else {
			  
			  displayToastMessage(ERROR_TOAST,responsedata.responseMessage);    
		       
			}
			 
		} catch (error) {
		
		  console.error(compName+': Error during logout:', error);
		  displayToastMessage(ERROR_TOAST,'Error occurred during logout, Please retry after sometime!');    
		  
		}
  
	  }

	const backtoHome = async (e) => {
		e.preventDefault();

		setIsLoading(true);

		setTimeout(() => {
			setIsLoading(false);
			navigate(URI_ALL_MEMBER_HOME);
		}, 1000);
	};

	return (
		<form >

			<Button
				sx={{
					mt: 2,
					textTransform: 'uppercase',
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
						<LogoutIcon />
					)
				}
				fullWidth
				color="primary"
			>
				Log out
			</Button>

			<Button
				sx={{
					mt: 2,
					textTransform: 'uppercase',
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
				onClick={backtoHome}
				variant="contained"
				disabled={isLoading}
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
						<HomeIcon />
					)
				}
				fullWidth
				color="primary"
			>
				Home Page
			</Button>
		</form>
	);
}

export default LogOut;
