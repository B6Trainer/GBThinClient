import { useNavigate } from 'react-router-dom';

// MUI
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';

import PageHeader from '@basecomponents/pageHeader';
import { URI_DASHBOARD_HOME } from '@/appcomponents/components/api/URL';

function PageHeaderSection(props) {

	const navigate = useNavigate();

    const handleNavigation = (path) => {
        navigate(path);
    };

	return (
		<PageHeader title="Web3 Control Pannel">
			<Breadcrumbs
				aria-label="breadcrumb"
				sx={{
					textTransform: 'uppercase',
				}}
			>
				<Link underline="hover" onClick={() => handleNavigation(URI_DASHBOARD_HOME)}>
					Home
				</Link>
				<Typography color="text.tertiary">Web3 Control Pannel</Typography>
				
			</Breadcrumbs>
		</PageHeader>
	);
}

export default PageHeaderSection;
