import { useNavigate } from 'react-router-dom';

// MUI
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';

import PageHeader from '@basecomponents/pageHeader';


function WelcomeSection(props) {

	const pagename=props.pagename;
	const navigate = useNavigate();

    const handleNavigation = (path) => {
        navigate(path);
    };

	return (
		<>
			<PageHeader title={pagename}>
				{/* <Breadcrumbs
					aria-label="breadcrumb"
					sx={{
						textTransform: 'uppercase',
					}}
				>
					<Link underline="hover" onClick={() => handleNavigation(URI_DASHBOARD_HOME)}>
						Home
					</Link>
					<Typography color="text.tertiary">Overview</Typography>
					
				</Breadcrumbs> */}
			</PageHeader>
		</>
		
	);
}

export default WelcomeSection;
