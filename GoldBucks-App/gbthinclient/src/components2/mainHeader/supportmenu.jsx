import { alpha } from '@mui/material/styles';
import { useState } from 'react';
import { useSelector } from 'react-redux';
// MUI
import Avatar from '@mui/material/Avatar';
import ButtonBase from '@mui/material/ButtonBase';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
// Icons

// assets
import zaraAvatar from '@/assets/images/avatars/zara_avatar_2.png';
import AppUtil from '@/utils/helpers/apputils';

const compName='SupportMenu';
function SupportMenu() {

	
	let avatarName  = 'Ask Zara';

	const {getSupportBotURL} = AppUtil();
	const [anchorEl, setAnchorEl] = useState(null);

	const telegramLink=getSupportBotURL();//'https://t.me/gbdevsupportbot';

    const handleTelegramClick = (e) => {
        e.preventDefault();
        window.open(telegramLink, '_blank')
        
    };

	const handleClose = () => {
		setAnchorEl(null);
	};
	return (
		<>
		{console.log(compName+': Rendering2 : '	,telegramLink	)}

			<Stack height="100%" direction="row" flex={1} justifyContent="flex-end" alignItems="center" spacing={0}>

				<ButtonBase
					onClick={handleTelegramClick}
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
							src={zaraAvatar}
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
								xs: 'inline-block',
								sm: 'inline-block',
							}}
						>
							{avatarName}
						</Typography>

					</Stack>
				</ButtonBase>
			</Stack>
		</>
	);
}

export default SupportMenu;
