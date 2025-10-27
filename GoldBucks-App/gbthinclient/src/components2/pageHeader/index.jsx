import { useLocation, Navigate, Outlet,Link as RouterLink, useNavigate } from "react-router-dom";
import { IconButton, Tooltip } from '@mui/material';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import HomeIcon from '@mui/icons-material/Home';
import { URI_ALL_MEMBER_HOME } from "@/appcomponents/components/api/URL";

function PageHeader({ children, title, sx = {} }) {

	const navigate = useNavigate();
	 
	const goHome = async () => {
  
		  setTimeout(() => {
			  navigate(URI_ALL_MEMBER_HOME);
		  }, 100);
  
	 }

	return (

		<>

		<Stack  direction="row">

			<Tooltip title="Home">
				<IconButton color="primary" onClick={()=>goHome()}>
					<HomeIcon />
				</IconButton>
			</Tooltip>

			<Stack
				component="header"
				my={3}
				direction="row"
				justifyContent="space-between"
				alignItems="center"
				flexWrap="wrap"
				textTransform="uppercase"
				sx={sx}
			>

				<Typography
					variant="h5"
					pl={1.5}
					className='pageheader'
				>
					{title}
				</Typography>
				{children}
			</Stack>
		</Stack>
						{/* <Breadcrumbs
					aria-label="breadcrumb"
					sx={{
						textTransform: 'uppercase',
					}}
				>
					<Link underline="hover" component={RouterLink} to="/pages/profile">
						Personal Details
					</Link>
					<Typography color="text.tertiary">Settings</Typography>
				</Breadcrumbs> */}

			</>
	);
}

export default PageHeader;
