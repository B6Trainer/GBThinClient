import useAutoCounter from '@hooks/useAutoCounter';

import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import LinearProgress from '@mui/material/LinearProgress';

import CardHeader from '@basecomponents/cardHeader';

const SALES_PROGRESS_DATA = [
	{
		sale: 43765,
		progress: 70,
		color: 'info',
	},
	{
		sale: 14220,
		progress: 30,
		color: 'error',
	},
	{
		sale: 20220,
		progress: 80,
		color: 'success',
	},
	{
		sale: 24224,
		progress: 50,
		color: 'warning',
	},
	{
		sale: 35224,
		progress: 75,
		color: 'tertiary',
	},
];

const compName='LevelProgressCard';
function LevelProgressCard(props) {

	const node = props?.node;  	
	const nodeEarnings = props?.nodeEarnings;  	
	const selectedNode=node?.node_id;
	const levelEarnings=(nodeEarnings?.topup_l)?parseFloat(nodeEarnings?.topup_l).toFixed(2): 0;


	return (
		<Card>
			<CardHeader title={`Level Rewards - ${levelEarnings}`} size="small" />
			<Stack spacing={2} mt={2}>
				
				<LevelProgress key={2} level={'Level-2'} earnings={nodeEarnings?.level_2} totalEarnings={levelEarnings} color={'info'}/>
				<LevelProgress key={4} level={'Level-4'} earnings={nodeEarnings?.level_4} totalEarnings={levelEarnings} color={'error'}/>
				<LevelProgress key={6} level={'Level-6'} earnings={nodeEarnings?.level_6} totalEarnings={levelEarnings} color={'success'}/>
				<LevelProgress key={8} level={'Level-8'} earnings={nodeEarnings?.level_8} totalEarnings={levelEarnings} color={'warning'}/>
				<LevelProgress key={10} level={'Level-10'} earnings={nodeEarnings?.level_10} totalEarnings={levelEarnings} color={'tertiary'}/>
				<LevelProgress key={12} level={'Level-12'} earnings={nodeEarnings?.level_12} totalEarnings={levelEarnings} color={'info'}/>


			</Stack>
		</Card>
	);
}

function LevelProgress(props) {
	const color=props?.color;
	const earnings=(props?.earnings)?parseFloat(props?.earnings).toFixed(2): 0;
	const levelName=props?.level || '';
	const totalEarnings=props?.totalEarnings || 0;
	const percentage=(totalEarnings >0 )?(earnings/totalEarnings):0;

	
	const counter = useAutoCounter({
		limiter: earnings,
		increment: 2,
		interval: 10,
	});
	return (
		<div>
			<Typography variant="body2" color="text.secondary" gutterBottom>
				{`${levelName} : `} 
				<b>{`${parseFloat(earnings).toFixed(2)}`}</b>{` USDT`}
			</Typography>
			<LinearProgress
				variant="determinate"
				color={color}
				value={percentage * 100}
				sx={{
					height: 7,
				}}
			/>
		</div>
	);
}

export default LevelProgressCard;
