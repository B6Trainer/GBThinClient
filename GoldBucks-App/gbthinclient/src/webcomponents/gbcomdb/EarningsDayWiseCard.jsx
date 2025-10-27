import { useState } from 'react';
import { useTheme } from '@mui/material/styles';

import Chart from 'react-apexcharts';
import getDefaultChartsColors from '@helpers/getDefaultChartsColors';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import CardHeader from '@basecomponents/cardHeader';

function EarningsDayWiseCard(props) {
	const [viewBy, setViewBy] = useState('month');

	const node = props?.node;  	
	const nodeEarnings = props?.nodeEarnings;  	

	let dates = {};
	let rewards = {};
	let dataseries = [];
	const daywiseearnings=nodeEarnings?.rewards_day_wise;

	if (daywiseearnings) {
		//dates = Object.keys(daywiseearnings);
		dates = Object.keys(daywiseearnings).map(dateStr => {
			const date = new Date(dateStr);
			const day = String(date.getUTCDate()).padStart(2, '0'); // Ensure two digits
			const month = String(date.getUTCMonth() + 1).padStart(2, '0'); // Month is 0-based
			return `${day}/${month}`;
		});
		rewards = Object.values(daywiseearnings).map(value => parseFloat(value).toFixed(2));
		dataseries = [
			{
				name: 'Earnings Daywise',
				data: rewards.map(value => parseFloat(value)), 
			},
		];
	}

	/* const changeTab = (tabKey) => {
		setViewBy(tabKey);
	}; */
	return (
		<Card>
			<CardHeader title="Day wise earnings" size="small">
				{/* <Stack direction="row" alignItems="center" spacing={0}>
					{['day', 'week', 'month'].map((tab, i) => (
						<Button
							key={i}
							size="small"
							onClick={() => setViewBy(tab)}
							variant={viewBy === tab ? 'outlined' : 'text'}
							sx={{
								textTransform: 'capitalize',
								color: viewBy === tab ? 'primary.main' : 'text.secondary',
							}}
						>
							{tab}
						</Button>
					))}
				</Stack> */}
				
			</CardHeader>
			<CustomersChart activeView={viewBy} dates={dates} dataseries={dataseries}/>
		</Card>
	);
}


function getCustomerGraphConfig(config) {
	return {
		options: {
			colors: getDefaultChartsColors(3),
			chart: {
				...(config?.mode === 'dark' && { foreColor: '#fff' }),
				toolbar: {
					show: false,
				},
				zoom: {
					enabled: false,
				},
				parentHeightOffset: 0,
			},
			...(config?.mode === 'dark' && {
				tooltip: {
					theme: 'dark',
				},
			}),
			dataLabels: {
				enabled: false,
			},

			grid: {
				row: {
					colors: [config?.mode === 'dark' ? '#0008' : '#0001', 'transparent'],
					opacity: 0.5,
				},
				xaxis: {
					lines: {
						show: true,
					},
				},
				yaxis: {
					lines: {
						show: true,
					},
				},
			},
			legend: {
				show: true,
				position: 'bottom',
				floating: true,
				offsetY: 20,
			},
			xaxis: {
				categories: config?.xaxis,//[1, 2, 3, 4, 5, 6, 7, 8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
				labels: {
					formatter(val) {
						return `${val}`;
					},
				},
			},
		},
		
	};
}
function CustomersChart({ activeView,dates ,dataseries}) {
	const theme = useTheme();


	return (
		<>
		
			{
				(dataseries)&&
				<Box
				component={Chart}
				options={getCustomerGraphConfig({ mode: theme.palette.mode , xaxis: dates})?.options}
				series={dataseries}
				type="bar"
				width="100%"
				ml={-1}
			/>
			}
		</>
	);
}

export default EarningsDayWiseCard;
