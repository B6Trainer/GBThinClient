import { useState } from 'react';
import { Link as RouterLink, useNavigate ,useLocation} from 'react-router-dom';
import {useSelector} from 'react-redux'
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

import { NavLink } from './navItem';
import NavMenu from './navMenu';


function NavLinks({ navItems }) {
	
	const userInfo = useSelector(state => state.userReducer.userSD);

	var rolesArray =(userInfo?.roles)?userInfo.roles:[];

	const navMenuItems = navItems.map((item) => {
		const { title, type, Icon, id, menuMinWidth, menuChildren, href,access } = item;

		var linkType=type;
		
		if(access && access.length >=1){
			var allowaAccess = rolesArray.some(value => access.includes(value));
			if (!allowaAccess){
				linkType='empty'
			}
		}else{
			linkType='empty'
		}
		
		switch (linkType) {
			case 'group':
				return (
					<NavMenu key={id} minWidth={menuMinWidth} menuChildren={menuChildren} Icon={Icon} title={title} />
				);
			case 'item':
				return <NavLink key={id} href={href} Icon={Icon} title={title} />;
			case 'empty':
					return <></>;
			default:
				return (
					<Typography key={id} variant="h6" color="error" align="center">
						Menu Items Error
					</Typography>
				);
		}
	});

	return (
		<Stack width="100%" direction="row" component="nav" borderLeft={1} borderColor="border" flexWrap="wrap">
			{navMenuItems}
		</Stack>
	);

}

export default NavLinks;
