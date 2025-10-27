import { Link as RouterLink } from 'react-router-dom';

import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';

import Box from '@mui/material/Box';


import CardHeader from '@basecomponents/cardHeader';
import ComingSoonOverlay from '@/appcomponents/components/signalsroom/matrix/comingsoonoverlay';
import { URI_PRD_BULKTRANSFER, URI_PRD_LINKGEN, URI_PRD_TOKENCONVERTOR } from '@/appcomponents/components/api/URL';



const PRIMARY_PRODUCTS = [
	{
		rewardname: 'Earnings',
		bgcolor: 'tertiary.100',
		validity: 'Free',
		url: URI_PRD_LINKGEN,
		active: true,
		desc: 'Total Earning made by this node'
	},
	{
		rewardname: 'Bulk Payments',
		bgcolor: 'warning.light',
		validity: '3 Months',		
		url: URI_PRD_BULKTRANSFER,
		active: true,
		desc: 'Want to send bulk payments? This product is for you.'
	},
	{
		rewardname: 'Token Convertor',
		bgcolor: 'success.300',
		validity: 'Free',
		url: URI_PRD_TOKENCONVERTOR,
		active: true,
		desc: 'Convert the tokens. Exhcange USDT and IMUSD'
	},
	{
		rewardname: 'Trading Index',
		bgcolor: 'primary.300',
		validity: '3 Months',
		url: '#5F9FED',
		active: false,
		desc: 'Get a Trading Index product worth 100 IM-USD for FREE'
	},


];

const PRODUCTS = [
	{
		title: 'Summary',
		palette: PRIMARY_PRODUCTS,
	},
];

const main=0;

function ProductsLandingPage() {
	return (
		<>
			
				<Card type="section" className='background-glossy'>
					<CardHeader
						title="Summary"
						subtitle="View of your Gold Mine"
					>

					</CardHeader>
					
						{PRODUCTS.map(({ title, palette }) => (
						

								<Grid className='background-glossy' container spacing={3}>
								
								<Divider
									sx={{
										my: 1,
										mb: 3,
									}}
								/>
									{palette.map((product, i) => (
										<Grid item xs={12} sm={4} md={3} lg={3} key={i} paddingLeft={'20px'}>
											<RewardBox product={product} />
										</Grid>
									))}
								</Grid>
						
						))}
					
				</Card>

			
		</>
	);
}

function RewardBox({ product }) {
	const { rewardname, bgcolor, desc, validity, active, url } = product;
	return (
		<>

			<ComingSoonOverlay loading={!active}>
			<Stack  className='background-glossy' component={Card}	height="100%" p={1} direction="column" spacing={2} 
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
				className='background-glossy'
				width="100%"
				height={250}
				
				borderRadius={5}
				display="grid"
				justifyContent="center"
				alignItems="center"
				component={RouterLink} to={url}
			>
				<Typography p={1} justifyContent={'center'} fontSize={20} variant="subtitle1">
					{rewardname}
				</Typography>
				<Typography p={1} variant="body1">{desc}</Typography>
			</Box>
			<Stack mt={2} direction="row" justifyContent="space-between" alignItems="baseline">
				<Typography variant="caption">{validity}</Typography>
				<Typography variant="subtitle1">Read More</Typography>
			</Stack>
			</Stack>

			</ComingSoonOverlay>
		</>
	);
}

function TypographyCard({ children }) {
	return (
		<Card
			variant="outlined"
			sx={{
				'&:hover': {
					boxShadow: 26,
				},
			}}
		>
			{children}
		</Card>
	);
}



export default ProductsLandingPage;
