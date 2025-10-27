import { useEffect, useState } from 'react';
import {useSelector} from 'react-redux'
import { Link as RouterLink } from 'react-router-dom';
import { alpha } from '@mui/material/styles';
// MUI
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import ButtonBase from '@mui/material/ButtonBase';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import MenuList from '@mui/material/MenuList';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';

// Icons
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import LockPersonOutlinedIcon from '@mui/icons-material/LockPersonOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import LightbulbIcon from '@mui/icons-material/Lightbulb';

// assets
import metamasklogo from '/images/logo/metamasklogo2.png';


// Components
import NotificationsButton from './notificationButton';
import { LOGOUT_URL, URI_ACCOUNT_SETTINGS, URI_DASHBOARD_WALLCONNECT, URI_LOGOUT } from '@/appcomponents/components/api/URL';
import { Badge, IconButton } from '@mui/material';
import BlinkingElement from '@/utils/elements/BlinkingElement';

const compName='MetaMask';
function MetaMask() {

	const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
	
	const CONNECTED='Connected';
	const NOT_CONNECTED='Not Connected';
	const INVALID_CONNECTION='Invalid Chain Connected';

	const [status, setStatus] = useState('Not Connected');

	const fetchData = async () => {

        if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
			setStatus(NOT_CONNECTED);            
        }
		else if(!walletInfo?.validChain){
			setStatus(INVALID_CONNECTION);            
		}
		else {
			setStatus(CONNECTED);            
		}
	
	}

	useEffect(() => {    
		console.log(compName+" Use effect[] initialising");   
		fetchData();   
	}, []);

	useEffect(() => {    
		console.log(compName+" Use effect[walletInfo] initialising");   
		fetchData();   
	}, [walletInfo]);
	

	return (
		<>
		{console.log(compName+': Rendering : ')}
			
			<Stack height="100%" direction="row" flex={1} justifyContent="flex-end" alignItems="center" spacing={0}>

				<ButtonBase					
					variant="outlined"
					sx={{
						
						height: '100%',
						overflow: 'hidden',
						borderRadius: '1px',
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
					<Stack width="100%" direction="row" justifyContent="space-between" alignItems="center" spacing={0}
							component={RouterLink} to={URI_DASHBOARD_WALLCONNECT} title={status}>

					
						<Avatar
							alt="MetaMask Img"
							src={metamasklogo}
							sx={{
								width: 25,
								height: 25,
								
							}}
						/>
												
					
						<IconButton size="small" >
						{
							(status === CONNECTED)?
							(
								<>
									<Badge  overlap="rectangular" >
										<TipsAndUpdatesIcon color="success" fontSize="small" />									
									</Badge>									
								</>
							)
							:
							(
								<>

									<BlinkingElement>
										<Badge  overlap="rectangular" >
											<LightbulbIcon color={status === NOT_CONNECTED ?'error':'warning'} fontSize="small" />									
										</Badge>
									</BlinkingElement>

								</>
							)
						}

							
						</IconButton> 

						
					</Stack>
				</ButtonBase>
			</Stack>
		</>
	);
}



export default MetaMask;
