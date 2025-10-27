import { useSelector } from '@/store';
import { selectThemeConfig } from '@/store/theme/selectors';
import { Outlet, useLocation } from 'react-router-dom';

import GBMinimalLoader from '@/appcomponents/components/base/gbminimalloader';
import WidthPageTransition from '@hocs/widthPageTransition';
import withScrollTopFabButton from '@hocs/withScrollTopFabButton';


// MUI
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
// Icons
import MarqueeBottom from '@/appcomponents/components/pages/public/homepage/MarqueBottom';
import Navbar from '@/appcomponents/components/pages/public/homepage3/components/menu/Navbar';
import Footer from '@/components2/footer';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
//import Navbar from '@/appcomponents/components/pages/public/homepage2/assets/layout/Navbar';

function FabButton() {
	/* <Fab
		size="small"
		aria-label="scroll back to top"
		sx={{ bgcolor: 'primary.light' }}
	>
		<KeyboardArrowUpIcon color="primary" />
	</Fab> */
	return (
		<Fab size="small" aria-label="scroll back to top" color="secondary">
			<KeyboardArrowUpIcon />
		</Fab>
	);
}

function GBHomeLayout({ container = 'lg', pb = true }) {
	const location = useLocation();
	const { pageTransitions } = useSelector(selectThemeConfig);

	return (

		<>
				
			<GBMinimalLoader/>
			<Box display="flex" minHeight="100vh" flexDirection="column">

					<Header />
						{pageTransitions ? (
							<WidthPageTransition location={location.key}>
								<Outlet />
							</WidthPageTransition>
						) : (
							<Outlet />
						)}

					{withScrollTopFabButton(FabButton)}
					<Footer />
				</Box>
				
		</>

	);
}

function Header() {
	const { stickyHeader } = useSelector(selectThemeConfig);

	return (
		<>
			
			<GBMinimalLoader/>
			<MarqueeBottom/>
			<Navbar/>
			{/* <HomePageNavbar navItems={navItems} position={stickyHeader ? 'sticky' : 'static'}/> */}
		</>
	);
}




export default GBHomeLayout;
