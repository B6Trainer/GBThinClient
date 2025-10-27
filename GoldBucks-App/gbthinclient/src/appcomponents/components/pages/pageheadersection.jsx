// MUI
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';

import PageHeader from '@basecomponents/pageHeader';

function PageHeaderSection(props) {

	const headerName=props.PageName;
	return (
		<PageHeader  title={headerName}>
			{/* <Breadcrumbs
				aria-label="breadcrumb"
				sx={{
					textTransform: 'uppercase',
				}}
			>
				<Link underline="hover" href="#!">
					Home
				</Link>
				<Typography color="text.tertiary">Dashboard</Typography>
			</Breadcrumbs> */}
		</PageHeader>
	);
}

export default PageHeaderSection;
