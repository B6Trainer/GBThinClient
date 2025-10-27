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
			...(config?.mode === 'dark' && { foreColor: '#fff' }),
			toolbar: {
				show: false,
			},
			sparkline: {
				enabled: true,
			},
			parentHeightOffset: 0,
		},
		labels: config?.labels,//['Direct Mining', 'Level Mining', 'Upgrade Mining','Affiliate Directs Mining','Affiliate Mining'],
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
			offsetY: 200,
			markers: {
				width: 20,
				height: 20,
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
							fontSize: 13,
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
	series: [20, 20, 20,23,22],
});

function EarningPieChart(props) {
	
	const theme = useTheme();
	
	const nodeEarnings = props.nodeEarnings;
	const node = nodeEarnings?.node;
	const nodeType= node?.node_type;

	let earningArray = [];
	let labels = [];

	if(nodeType === 'N' || nodeType === 'R'){
		labels= ['Direct Mining', 'Level Mining', 'Upgrade Mining','Affiliate Directs Mining'];
		earningArray=
		[
			(nodeEarnings?.topup_dr)?nodeEarnings.topup_dr:0.0,
			(nodeEarnings?.topup_l)?nodeEarnings.topup_l:0.0,
			(nodeEarnings?.topup_spl)?nodeEarnings.topup_spl:0.0,
			(nodeEarnings?.affdir_ref)?nodeEarnings.affdir_ref:0.0,

		];
	}

	if(nodeType === 'A'){
		labels= ['Affiliate Directs Mining','Affiliate Mining'];
		earningArray=
		[
			(nodeEarnings?.aff_ref)?nodeEarnings.aff_ref:0.0,
			(nodeEarnings?.affdir_ref)?nodeEarnings.affdir_ref:0.0,

		];
	}



	return (
		<Card>
			<CardHeader className='background-glossy'  title="My Earnings (USDT)" size="small" />
			<Box
				 
				color="text.primary"
				component={Chart}
				options={getCustomerGraphConfig({ mode: theme.palette.mode,labels })?.options}
				series={earningArray}
				type="donut"
				width="100%"
				height="50vh"
				mb={15}
				mt={4}
			/>
		</Card>
	);
}

export default EarningPieChart;
