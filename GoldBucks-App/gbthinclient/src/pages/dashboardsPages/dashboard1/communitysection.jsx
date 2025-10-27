import { useState } from 'react';
import {useSelector} from 'react-redux'

import useAutoCounter from '@hooks/useAutoCounter';

import Chart from 'react-apexcharts';
import getDefaultChartsColors from '@helpers/getDefaultChartsColors';
import { Alert, AlertTitle, IconButton, InputAdornment, TextField } from '@mui/material';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';


import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import USDTAvailabilityCard from '@/appcomponents/components/pages/USDTAvailabilityCard';
import IMUSDBuySellCard from '@/appcomponents/components/pages/IMUSDAvailabilityCard';
import DBAddressSection from '@/appcomponents/components/pages/DBAddressSection';

function DBEcoSystemSection() {

	const userInfo = useSelector(state => state.userReducer.userSD);	
	const userName=userInfo?.user_pd?.firstname;

	return (
		<section>


				<Typography variant="h3" >
					Welcome to Infinito Meta AI Eco System!
				</Typography>
				<Typography variant="body2" color="text.tertiary" fontSize={15}>
					Dive into the Eco System
				</Typography>
				{/* <Typography pt={4} variant="subtitle1" fontWeight="500" textTransform="uppercase">
						{`Your wallet summary:- `}
					<IconButton color="primary" aria-label="reload" size="small" >
						<RefreshIcon fontSize="inherit" />
					</IconButton>
				</Typography> */}

			<Grid container spacing={3}>				
				
				<Grid item xs={12} sm={12} md={12}>					
					<DBAddressSection/>
				</Grid>
			</Grid>
		</section>
	);
}

function SectionContainer({ children, background }) {
	return (
		<Card
			sx={{
				position: 'relative',
				height: '100%',
			}}
		>
			<Box position="absolute" top="0" bottom="0" left="0" right="0">
				{background}
			</Box>
			{children}
		</Card>
	);
}

const bitcoinGraphConfig = {
	options: {
		colors: getDefaultChartsColors(3),
		chart: {
			toolbar: {
				show: false,
			},
			sparkline: {
				enabled: true,
			},
			parentHeightOffset: 0,
		},
		stroke: {
			width: 2,
		},
		markers: {
			size: 5,
		},
		grid: {
			show: false,
		},
		xaxis: {
			show: false,
		},
		tooltip: {
			enabled: false,
		},
		yaxis: {
			show: false,
		},
	},
	series: [
		{
			name: 'series-1',
			data: [6, 8, 7, 10, 14, 11, 16, 18],
		},
		{
			name: 'series-2',
			data: [2, 4, 3, 4, 5, 3, 5, 4],
		},
	],
};

function BitcoinEarningsSection() {
	const counter = useAutoCounter({
		limiter: 0.0345,
		increment: 0.001,
		interval: 10,
	});
	return (
		<SectionContainer
			background={
				<Chart
					options={bitcoinGraphConfig.options}
					series={bitcoinGraphConfig.series}
					type="area"
					style={{
						position: 'absolute',
						bottom: '-10px',
						left: '-10px',
						right: '-10px',
					}}
					width="100%"
					height="70%"
				/>
			}
		>
			<Stack
				spacing={1}
				direction="column"
				height="100%"
				width={{
					xs: '100%',
					md: '70%',
				}}
				pb={{
					xs: 30,
					md: 0,
				}}
			>
				<Typography variant="subtitle1" fontSize={55}>
					Wallet Connection
					<Typography variant="subtitle1" component="span">
						BTC
					</Typography>
				</Typography>
				<Typography variant="subtitle1">BITCOIN EARNINGS</Typography>
				<Typography variant="body2" color="text.secondary" pb={2}>
					Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus...
				</Typography>
				<Button
					variant="outlined"
					size="medium"
					endIcon={<ChevronRightIcon />}
					sx={{
						width: 'fit-content',
						textTransform: 'uppercase',
					}}
				>
					View Statements
				</Button>
			</Stack>
		</SectionContainer>
	);
}

const combinedStatConfig = {
	options: {
		colors: getDefaultChartsColors(2),
		plotOptions: {
			bar: {
				columnWidth: '95%',
			},
		},
		chart: {
			toolbar: {
				show: false,
			},
			sparkline: {
				enabled: true,
			},
			parentHeightOffset: 0,
		},
		grid: {
			show: false,
		},
		xaxis: {
			show: false,

			categories: [1],
		},
		tooltip: {
			enabled: false,
		},
		yaxis: {
			show: false,
		},
	},
	series: [
		{
			name: 'series-1',
			data: [20, 25, 10, 20, 15, 18, 15, 3, 2, 5, 3, 2, 4, 5, 1, 2],
		},
		{
			name: 'series-2',
			data: [10, 30, 45, 30, 25, 15, 10, 4, 3, 2, 5, 2, 3, 2, 4, 5],
		},
	],
};
function CombinedStatSection() {
	const counter = useAutoCounter({
		limiter: 0.0873,
		increment: 0.001,
		interval: 10,
	});
	return (
		<SectionContainer
			background={
				<Chart
					options={combinedStatConfig.options}
					series={combinedStatConfig.series}
					type="bar"
					style={{
						position: 'absolute',
						bottom: '0',
						left: '0',
						right: '0',
					}}
					width="100%"
					height="90%"
				/>
			}
		>
			<Stack ml="auto" width="50%" spacing={0}>
				<Typography variant="subtitle1" fontSize={35}>
					{Math.round(counter * 10000) / 10000}{' '}
					<Typography variant="subtitle1" component="span">
						ETH
					</Typography>
				</Typography>
				<Typography variant="subtitle1">Community Growth Graph</Typography>
				<Typography variant="subtitle2">
					This graph shows the joiners and top up timeseries.
				</Typography>
				{/* <Button
					variant="text"
					size="small"
					endIcon={<ChevronRightIcon />}
					sx={{
						width: 'fit-content',
						textTransform: 'uppercase',
					}}
				>
					View Report
				</Button> */}
			</Stack>
		</SectionContainer>
	);
}

function USDTSection() {
	

	return (
		<SectionContainer>
			<Stack ml="auto" width="100%" spacing={0}>
				<USDTAvailabilityCard view={true}/>
			</Stack>
		</SectionContainer>
	);
}

function IMUSDBuySellSection() {
	

	return (
		<SectionContainer>
			<Stack ml="auto" width="100%" spacing={0}>
				<IMUSDBuySellCard view={true}/>
			</Stack>
		</SectionContainer>
	);
}


const joinersGraphConfig = {
	options: {
		colors: getDefaultChartsColors(3),
		chart: {
			toolbar: {
				show: false,
			},
			sparkline: {
				enabled: true,
			},
			parentHeightOffset: 0,
		},
		stroke: {
			curve: 'straight',
			width: 1,
		},
		markers: {
			size: 4,
		},
		grid: {
			show: false,
		},
		xaxis: {
			show: false,
		},
		tooltip: {
			enabled: false,
		},
		yaxis: {
			show: false,
		},
	},
	series: [
		{
			name: 'series-1',
			data: [5, 7, 7, 9, 8, 10, 11, 8, 7, 6, 9, 7, 10, 11],
		},
	],
};

function JoinersStatSection() {
	const counter = useAutoCounter({
		limiter: 29931,
		increment: 1000,
		interval: 10,
	});
	return (
		<SectionContainer
			background={
				<Chart
					options={joinersGraphConfig.options}
					series={joinersGraphConfig.series}
					type="area"
					style={{
						position: 'absolute',
						bottom: '-10px',
						left: '-10px',
						right: '-10px',
					}}
					width="100%"
					height="30%"
				/>
			}
		>
			<Stack spacing={0} direction="column" width="100%" justifyContent="center" alignItems="center">
				<Typography variant="subtitle1" fontSize={35}>
					{counter.toLocaleString()}
				</Typography>
				<Typography variant="subtitle1">NEW METIZEN JOINERS</Typography>
				<Typography variant="subtitle2" color="text.secondary" pb={2}>
					This stat represents the total New Metizen joining the community.
				</Typography>
			</Stack>
		</SectionContainer>
	);
}
const topupGraphConfig = {
	options: {
		colors: getDefaultChartsColors(4),
		chart: {
			toolbar: {
				show: false,
			},
			sparkline: {
				enabled: true,
			},
			parentHeightOffset: 0,
		},
		stroke: {
			curve: 'straight',
			width: 1,
		},
		markers: {
			size: 4,
		},
		grid: {
			show: false,
		},
		xaxis: {
			show: false,
		},
		tooltip: {
			enabled: false,
		},
		yaxis: {
			show: false,
		},
	},
	series: [
		{
			name: 'series-1',
			data: [5, 7, 7, 10, 8, 10, 7, 6, 7, 7, 8, 7, 11, 10],
		},
	],
};

function TopupStatSection() {
	const counter = useAutoCounter({
		limiter: 45231,
		increment: 1000,
		interval: 10,
	});
	return (
		<SectionContainer
			background={
				<Chart
					options={topupGraphConfig.options}
					series={topupGraphConfig.series}
					type="area"
					style={{
						position: 'absolute',
						bottom: '-10px',
						left: '-10px',
						right: '-10px',
					}}
					width="100%"
					height="30%"
				/>
			}
		>
			<Stack spacing={0} direction="column" width="100%" justifyContent="center" alignItems="center">
				<Typography variant="subtitle1" fontSize={35}>
					{counter.toLocaleString()}
				</Typography>
				<Typography variant="subtitle1">TOTAL TOP UP</Typography>
				<Typography variant="subtitle2" color="text.secondary" pb={2}>
					This stat shows the total top up done in the community...
				</Typography>
			</Stack>
		</SectionContainer>
	);
}

export default DBEcoSystemSection;
