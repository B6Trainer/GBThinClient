
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';


import CardHeader from '@basecomponents/cardHeader';




const PRIMARY_COMMUNITY_REWARDS = [
	{
		rewardname: 'Cash Back',
		bgcolor: 'tertiary.100',
		validity: 'One-Time',
		hex: '#96C0F3',
		dark: true,
		desc: 'Redeem 50 IMUSD as reward'
	},
	{
		rewardname: 'Gold Leverage',
		bgcolor: 'warning.light',
		validity: '3 Months',		
		hex: '#84B5F1',
		dark: true,
		desc: 'Get a Gold Leverage product worth 100 IM-USD for FREE'
	},
	{
		rewardname: 'Trading Index',
		bgcolor: 'success.300',
		validity: '3 Months',
		hex: '#5F9FED',
		dark: true,
		desc: 'Get a Trading Index product worth 100 IM-USD for FREE'
	},
	{
		rewardname: 'Trading Index',
		bgcolor: 'success.300',
		validity: '3 Months',
		hex: '#5F9FED',
		dark: true,
		desc: 'Get a Trading Index product worth 100 IM-USD for FREE'
	},
	{
		rewardname: 'Trading Index',
		bgcolor: 'success.300',
		validity: '3 Months',
		hex: '#5F9FED',
		dark: true,
		desc: 'Get a Trading Index product worth 100 IM-USD for FREE'
	},
	{
		rewardname: 'Trading Index',
		bgcolor: 'success.300',
		validity: '3 Months',
		hex: '#5F9FED',
		dark: true,
		desc: 'Get a Trading Index product worth 100 IM-USD for FREE'
	},


];

const REWARDS = [
	{
		title: 'Community Rewards',
		palette: PRIMARY_COMMUNITY_REWARDS,
	},
];

const main=0;

function Rewards() {
	return (
		<>
			
			<Stack spacing={3}>

				<Card type="section">
					<CardHeader
						title="Rewards Section"
						subtitle="Choose your rewards as per your eligibility"
					>

					</CardHeader>
					<Stack spacing={3}>
						{REWARDS.map(({ title, palette }) => (
							<TypographyCard variant="outlined" key={title}>
								<Typography variant="subtitle1">{title}</Typography>
								<Divider
									sx={{
										my: 1,
										mb: 3,
									}}
								/>
								<Grid container spacing={3}>
									{palette.map((color, i) => (
										<Grid item xs={12} sm={4} md={3} lg={3} key={i}>
											<RewardBox color={color} />
										</Grid>
									))}
								</Grid>
							</TypographyCard>
						))}
					</Stack>
				</Card>

			</Stack>
		</>
	);
}

function RewardBox({ color: colorData }) {
	const { rewardname, bgcolor, desc, validity, dark } = colorData;
	return (
		<>

			<Stack component={Card}	height="100%" p={1} direction="column" spacing={2} 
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
				height={250}
				bgcolor={bgcolor}
				borderRadius={5}
				display="grid"
				justifyContent="center"
				alignItems="center"
			>
				<Typography p={1} justifyContent={'center'}
					variant="subtitle1"
				>
					{rewardname}
				</Typography>
				<Typography p={1} variant="body1">{desc}</Typography>
			</Box>
			<Stack mt={2} direction="row" justifyContent="space-between" alignItems="baseline">
				<Typography variant="caption">{validity}</Typography>
				{/* <Typography variant="subtitle1">Claim</Typography> */}
			</Stack>
			</Stack>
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



export default Rewards;
