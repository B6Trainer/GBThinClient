// MUI
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
// Icons
import NavLinks from './navLinks/navlinks';
import ResponsiveAppBar from './navLinks/ResponsiveAppBar';

function Navbar({ navItems, position = 'sticky' }) {
	return (
		<AppBar position={position} elevation={26} sx={{ borderLeft: 0, borderRight: 0, }}>
			<Box  py={2}>
				<Container maxWidth="lg">
					{/* <NavLinks navItems={navItems} /> */}
					<ResponsiveAppBar navItems={navItems} />
				</Container>
			</Box>
		</AppBar>
	);
}

export default Navbar;
