import { alpha } from '@mui/material/styles';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link as RouterLink } from 'react-router-dom';
// MUI
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Divider from '@mui/material/Divider';
import ListItemIcon from '@mui/material/ListItemIcon';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
// Icons
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LockPersonOutlinedIcon from '@mui/icons-material/LockPersonOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';

// assets
import { AVATAR_LIST } from '@/utils/elements/ElementsConstants';

// Components
import { URI_ACCOUNT_SETTINGS, URI_LOGIN, URI_LOGOUT } from '@/appcomponents/components/api/URL';

const compName='LoggedUser';
function LoggedUser() {

	
	const userInfo = useSelector(state => state.userReducer.userSD);

	let avatar = 'avatar1';
	
	let clientNameSLH  = 'Login';

	if(userInfo?.nick_name){
		avatar = (userInfo?.user_acc?.avatar)?userInfo?.user_acc?.avatar:'avatar1';

		clientNameSLH  = (userInfo?.nick_name)?userInfo?.nick_name: 'Gold Member';
	}

	const [anchorEl, setAnchorEl] = useState(null);
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};
	return (
		<>
		{console.log(compName+': Rendering2 : ',
			AVATAR_LIST.find((obj) => obj.title === avatar)?.img	
		)}
			<Menu
				elevation={26}
				sx={{
					'& .MuiMenuItem-root': {
						mt: 0.5,
					},
				}}
				anchorEl={anchorEl}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'right',
				}}
				transformOrigin={{
					vertical: 'top',
					horizontal: 'right',
				}}
				open={Boolean(anchorEl)}
				onClose={handleClose}
			>
				<UserMenu handleClose={handleClose} />
			</Menu>
			<Stack height="100%" direction="row" flex={1} justifyContent="flex-end" alignItems="center" spacing={0}>

				<ButtonBase
					onClick={handleClick}
					variant="outlined"
					sx={{
						ml: 1,
						height: '100%',
						overflow: 'hidden',
						borderRadius: '25px',
						transition: '.2s',
						px: 1,
						transitionProperty: 'background,color',
						'&:hover': {
							bgcolor: (theme) => alpha(theme.palette.primary.main, 0.06),
						},
						'&:hover .MuiSvgIcon-root': {
							opacity: '1',
							// transform: 'translateX(10px)',
						},
					}}
				>
					<Stack width="100%" direction="row" justifyContent="space-between" alignItems="center" spacing={1}>
						<Avatar
							alt="User Img"
							src={AVATAR_LIST.find((obj) => obj.title === avatar)?.img}
							sx={{
								width: 25,
								height: 25,
								boxShadow: (theme) =>
									`0px 0px 0px 4px ${theme.palette.background.paper} ,0px 0px 0px 5px ${theme.palette.primary.main} `,
							}}
						/>
						<Typography
							variant="body2"
							display={{
								xs: 'none',
								sm: 'inline-block',
							}}
						>
							{clientNameSLH}
						</Typography>
						<ExpandMoreIcon
							fontSize="small"
							sx={{
								transition: '0.2s',
								opacity: '0',
							}}
						/>
					</Stack>
				</ButtonBase>
			</Stack>
		</>
	);
}

function UserMenu({ handleClose }) {

	const userInfo = useSelector(state => state.userReducer.userSD);
	
	const nickName  = (userInfo?.nick_name)?userInfo?.nick_name: 'Guest';
	const clientId  = (userInfo?.client_id)?userInfo?.client_id: 'NA';
	

	return (
		<MenuList
			sx={{
				p: 1,
				'& .MuiMenuItem-root': {
					borderRadius: 2,
				},
			}}
		>
			<Stack px={3}>
				<Typography variant="subtitle1" textAlign="center">
					{nickName}
				</Typography>
				<Typography variant="subtitle1" textAlign="center">
					{(nickName === 'Guest')?'': 'Gold Member'}
				</Typography>
				<Typography variant="subtitle1" textAlign="center">
					{(clientId === 'NA')?'': `Profile Id: ${clientId}`}
				</Typography>
			</Stack>
			
			

			<Divider
				sx={{
					borderColor: 'primary.light',
					my: 1,
				}}
			/>

			{
				(userInfo?.nick_name)?
				(
					<>
						<MenuItem onClick={handleClose} to={URI_ACCOUNT_SETTINGS} component={RouterLink}>
							<ListItemIcon>
								<SettingsOutlinedIcon fontSize="small" />
							</ListItemIcon>
							Account Settings
						</MenuItem>

						<Divider
							sx={{
								borderColor: 'primary.light',
								my: 1,
							}}
						/>

						<MenuItem onClick={handleClose} component={RouterLink} to={URI_LOGOUT}>
							<ListItemIcon>
								<ExitToAppIcon fontSize="small" />
							</ListItemIcon>
							Logout
						</MenuItem>
					</>
				)
				:
				(
					<>
					
					<MenuItem onClick={handleClose} component={RouterLink} to={URI_LOGIN}>
						<ListItemIcon>
							<ExitToAppIcon fontSize="small" />
						</ListItemIcon>
						Login
					</MenuItem>

					</>
				)


			}

		</MenuList>
	);
}

export default LoggedUser;
