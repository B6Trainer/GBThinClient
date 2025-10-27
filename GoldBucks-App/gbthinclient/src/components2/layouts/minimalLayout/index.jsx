import React from 'react'
import { Outlet } from 'react-router-dom';

import Box from '@mui/material/Box';
import MinimalLoader from '@/appcomponents/components/base/minimalloader';
import { Web3Provider } from '@/appcomponents/components/web3/web3provider';

function MinimalLayout() {


	return (

		<>
			<Web3Provider>		
			<MinimalLoader/>
			<Box
				component="main"
				minHeight="100vh"
				display="flex"
				justifyContent="center"
				alignItems="center"
				sx={{
					backgroundImage: (theme) =>
						theme.palette.mode === 'light'
							? `linear-gradient(60deg, 
							${theme.palette.primary.dark}  0%,
							${theme.palette.secondary[300]}  33%, 
							${theme.palette.tertiary.dark}  95%, 
							${theme.palette.primary.dark} 100%)`
							: `linear-gradient(60deg, 
							${theme.palette.primary[400]}  0%, 
							${theme.palette.secondary[300]}  33%, 
							${theme.palette.tertiary[100]}  90%, 
							${theme.palette.cuaternary.main} 100%)`,

					/* backgroundImage: (theme) =>
						`linear-gradient(45deg, ${theme.palette.primary[400]}  0%, ${theme.palette.secondary[300]}  33%, ${theme.palette.tertiary[100]}  66%, ${theme.palette.cuaternary.main} 100%)`,
				*/
				}}
			>
				<Outlet />
			</Box>
			</Web3Provider>		
		</>

	);
}

export default MinimalLayout;
