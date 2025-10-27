import '@/assets/css/style.css';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import '@fontsource/rubik/300.css';
import '@fontsource/rubik/400.css';
import '@fontsource/rubik/500.css';
import '@fontsource/rubik/700.css';

import { Outlet, useLocation } from 'react-router-dom';
import withScrollTopFabButton from '@hocs/withScrollTopFabButton';
import WidthPageTransition from '@hocs/widthPageTransition';

import { useSelector } from '@/store';
import { selectThemeConfig } from '@/store/theme/selectors';
// MUI
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Fab from '@mui/material/Fab';
// Icons
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

import navItems from './navItems';

// Components
import Footer from '@basecomponents/footer';
import Navbar from '@basecomponents/navbar';
import { Web3Provider } from '@/appcomponents/components/web3/web3provider';
import AppBaseLoader from '@/appcomponents/components/base/appbaseloader';
import GoldRateOverlay from '@/appcomponents/components/pages/db/home/common/goldrateoverlay';

function FabButton() {
	/* <Fab
		size="small"
		aria-label="scroll back to top"
		sx={{ bgcolor: 'primary.light' }}
	>
		<KeyboardArrowUpIcon color="primary" />
	</Fab> */
	return (
		<Fab size="small" aria-label="scroll back to top" color="highlight">
			<KeyboardArrowUpIcon />
		</Fab>
	);
}


function MainLayout({ container = 'lg', pb = true }) {
	const location = useLocation();
	const { pageTransitions } = useSelector(selectThemeConfig);

	return (
		<>
			<Web3Provider>		
				<Box display="flex" minHeight="100vh" flexDirection="column">
					<Header />
					<GoldRateOverlay/>
					<Container
						maxWidth={container}
						component="main"
						sx={{
							flex: '1 0 auto',
							...(pb && {
								pb: 5,
							}),
						}}
					>
						{pageTransitions ? (
							<WidthPageTransition location={location.key}>
								<Outlet />
							</WidthPageTransition>
						) : (
							<Outlet />
						)}
					</Container>
					{withScrollTopFabButton(FabButton)}
					<Footer />
				</Box>
			</Web3Provider>
		</>
	);
}

function Header() {
	const { stickyHeader } = useSelector(selectThemeConfig);

	return (
		<>
			{/* <BaseLoader/> */}
			<AppBaseLoader/>
			{/* <MainHeader /> */}
			<Navbar navItems={navItems} position={stickyHeader ? 'sticky' : 'static'} />
		</>
	);
}

export default MainLayout;
