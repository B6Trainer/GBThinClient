import { useTheme } from '@mui/material/styles';

import Chart from 'react-apexcharts';
import getDefaultChartsColors from '@helpers/getDefaultChartsColors';

import Card from '@mui/material/Card';
import Box from '@mui/material/Box';

import CardHeader from '@basecomponents/cardHeader';

const rewards=['Direct Mining', 'Level Mining', 'Upgrade Mining','Affiliate Direct Mining']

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
		labels: rewards,
		legend: {
			show: true,
			position: 'bottom',
			horizontalAlign: 'left',
			formatter(seriesName, opts) {
				return [seriesName, ' - ', opts.w.globals.series[opts.seriesIndex].toLocaleString()];
			},
			fontFamily: 'inherit',
			fontSize: 13,

			floating: true,
			offsetY: 90,
			markers: {
				width: 15,
				height: 15,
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
	series: [9212, 8768, 8355],
});

const compName='EarningChartCard';
function EarningChartCard(props) {
	const theme = useTheme();

	const node = props?.node;  	
	const nodeEarnings = props?.nodeEarnings;  	

	const dirref=(nodeEarnings?.topup_dr)?parseFloat(parseFloat(nodeEarnings.topup_dr).toFixed(2)):0.0;
	const levelRew=(nodeEarnings?.topup_l)?parseFloat(parseFloat(nodeEarnings.topup_l).toFixed(2)):0.0;
	const upgradeRew=(nodeEarnings?.topup_spl)?parseFloat(parseFloat(nodeEarnings.topup_spl).toFixed(2)):0.0;
	const affRew=(nodeEarnings?.affdir_ref)?parseFloat(parseFloat(nodeEarnings.affdir_ref).toFixed(2)):0.0;

	const earningArray=	[dirref,levelRew,upgradeRew,affRew];

	return (
		<Card>
			<CardHeader title={`${node?.node_id || 'Node'} Earnings Chart`} size="small" />
			<Box
				color="text.primary"
				component={Chart}
				options={getCustomerGraphConfig({ mode: theme.palette.mode })?.options}
				series={earningArray}
				type="donut"
				width="100%"
				height="100%"
				mb={12}
				mt={2}
			/>
		</Card>
	);
}

export default EarningChartCard;
