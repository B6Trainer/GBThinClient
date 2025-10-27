import { Link as RouterLink } from 'react-router-dom';

import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Box from '@mui/material/Box';


import { URI_ALL_WALLETS, URI_MFP_COMNODES, URI_MFP_NODES, URI_MFP_SFPNODES } from '@/appcomponents/components/api/URL';
import ComingSoonOverlay from '@/appcomponents/components/signalsroom/matrix/comingsoonoverlay';



const PRIMARY_PRODUCTS = [
	{
		quickLinkName: 'MFP Nodes',
		bgcolor: 'tertiary.100',
		validity: 'MFP Node',
		url: URI_MFP_NODES,
		active: true,
		desc: 'Check your nodes'
	},
	{
		quickLinkName: 'My Wallets',
		bgcolor: 'tertiary.100',
		validity: 'Wallets',
		url: URI_ALL_WALLETS,
		active: true,
		desc: 'Check your Wallets'
	},
	{
		quickLinkName: 'Sub Franchisees',
		bgcolor: 'warning.light',
		validity: 'Franchisee',		
		url: URI_MFP_SFPNODES,
		active: true,
		desc: 'Your Sub Franchisees'
	},
	{
		quickLinkName: 'Franchisee Referrals',
		bgcolor: 'success.300',
		validity: 'Franchisee',
		url: URI_MFP_COMNODES,
		active: true,
		desc: 'Your Sub Franchisees referrals'
	},



];

const PRODUCTS = [
	{
		title: 'Master Franchisee Section',
		palette: PRIMARY_PRODUCTS,
	},

];

const main=0;

function HomeLandingPage() {
	return (
		<>
			

			<Stack  p={1} direction="column" spacing={3} >		
				{PRODUCTS.map(({ title, palette }) => (
				<Card type="section" className='background-glossy' >
					<>
						<Stack  p={2} >	
						<Typography justifyContent={'center'}  variant="h3">
							{title}
						</Typography>

						<Divider sx={{my: 1,mb: 3,}} />

						<Grid container spacing={3}>
							<Divider sx={{my: 1,mb: 3,}} />
							
								{palette.map((product, i) => (
									<Grid item xs={6} sm={4} md={3} lg={3} key={i} paddingLeft={'20px'}>
										<QuickLinkBox product={product} />
									</Grid>
								))}
						</Grid>
						</Stack>
					</>
				</Card>
				
				))}
			</Stack>
					
	

			
		</>
	);
}

function QuickLinkBox({ product }) {
	const { quickLinkName, bgcolor, desc, validity, active, url } = product;
	return (
		<>

			<ComingSoonOverlay loading={!active}>
			<Stack  component={Card}	height="100%" p={1} direction="column" spacing={2} 
				sx={{
					overflow: 'visible',
					transition: 'all 0.5s',
					position: 'relative',
					border: main ? 2 : 0,
					borderColor: main ? 'primary.main' : 'border',
					'&:hover': {
						transform: 'translateY(-10px)',
					},
				}}
				
			>
			<Box
				width="100%"							
				borderRadius={5}
				display="grid"
				justifyContent="center"
				alignItems="center"
				component={RouterLink} to={url}
			>
				<Typography justifyContent={'center'}  variant="h4">
					{quickLinkName}
				</Typography>
				<Typography  variant="body2">{desc}</Typography>
			</Box>
			<Stack mt={2} direction="row" justifyContent="space-between" alignItems="baseline">
				<Typography variant="caption">{validity}</Typography>
				<Typography variant="subtitle2">Know More</Typography>
			</Stack>
			</Stack>

			</ComingSoonOverlay>
		</>
	);
}





export default HomeLandingPage;
