import { useTheme } from '@mui/material/styles';

import Chart from 'react-apexcharts';
import getDefaultChartsColors from '@helpers/getDefaultChartsColors';

import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import CardHeader from '@basecomponents/cardHeader';

const getCustomerGraphConfig = (config) => (
	{
	options: {
		colors: getDefaultChartsColors(7),
		chart: {
			...(config?.mode === 'dark' && { foreColor: 'white' }),
			toolbar: {
				show: false,
			},
			sparkline: {
				enabled: true,
			},
			parentHeightOffset: 0,
		},
		labels: ['Direct Mining', 'Level Mining', 'Upgrade Mining','Affiliate Direct Mining'],
		legend: {
			show: true,
			position: 'bottom',
			horizontalAlign: 'left',
			formatter(seriesName, opts) {
				return [seriesName, ' - ', opts.w.globals.series[opts.seriesIndex].toLocaleString()];
			},
			fontFamily: 'inherit',
			fontSize: 12,

			floating: true,
			offsetY: 20,
			markers: {
				width: 10,
				height: 10,
			},
		},
		tooltip: {
			formatter(value) {
				return (+value).toLocaleString();
			},
		},
		plotOptions: {
			pie: {
				donut: {
					labels: {
						show: true,
						name: {
							fontFamily: 'inherit',
							fontSize: 15,
						},
						value: {
							formatter(value) {
								return (+value).toLocaleString();
							},
						},
						total: {
							show: true,
						},
					},
				},
			},
		},
	},
	series: [20, 20, 20],
});

function EarningPieChart(props) {
	const theme = useTheme();
	
	const nodeEarnings = props.nodeEarnings;
	const earningArray=
			[
				// (nodeEarnings?.join_dr)?nodeEarnings.join_dr:0.0,
				// (nodeEarnings?.join_l)?nodeEarnings.join_l:0.0,
				(nodeEarnings?.topup_dr)?nodeEarnings.topup_dr:0.0,
				(nodeEarnings?.topup_l)?nodeEarnings.topup_l:0.0,
				(nodeEarnings?.topup_spl)?nodeEarnings.topup_spl:0.0,
				(nodeEarnings?.affdir_ref)?nodeEarnings.affdir_ref:0.0,
			];


	return (
		<Card>
			<CardHeader className='background-glossy'  title="Node Earnings (USDT)" size="small" />
			<Box
				
				color="text.primary"
				component={Chart}
				options={getCustomerGraphConfig({ mode: theme.palette.mode })?.options}
				series={earningArray}
				type="donut"
				width="100%"
				height="100%"
				mb={5}
				mt={4}
			/>
		</Card>
	);
}

export default EarningPieChart;
