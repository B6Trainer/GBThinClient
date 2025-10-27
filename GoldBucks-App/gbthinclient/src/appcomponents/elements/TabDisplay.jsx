import useAutoCounter from '@hooks/useAutoCounter';


// MUI
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';


function TabDisplay(props) {

	const Tab_Data=props?.TabData
	return (

		<Grid
			container
			sx={{
				borderRadius: 1,
				overflow: 'hidden',
			
				boxShadow: 26,
				'--Grid-borderWidth': '1px',
				borderTop: 'var(--Grid-borderWidth) solid',
				borderLeft: 'var(--Grid-borderWidth) solid',
				borderColor: 'border',
				'& > div': {
					borderRight: 'var(--Grid-borderWidth) solid',
					borderBottom: 'var(--Grid-borderWidth) solid',
					borderColor: 'border',
				},
			}}
		>
			{Tab_Data.map((stat) => (
				<Grid item xs={12} sm={6} md={3} key={stat.id}>
					<StatSection statData={stat} />
				</Grid>
			))}
		</Grid>

	);
}

function StatSection({ statData }) {
	const { name, total, color, Icon } = statData;
	const counter = useAutoCounter({
		limiter: total,
		increment: 50,
		interval: 10,
	});

	return (
		<Stack p={1} direction="row" spacing={2} alignItems="center">
			<Icon
				sx={{
					fontSize: 25,
					color,
				}}
				color="disabled"
			/>
			<span>
				<Typography color={color} variant="h5" textTransform="uppercase">
					{name}
				</Typography>
				<Typography fontSize={16}>{total}</Typography>
			</span>
		</Stack>
	);
}

export default TabDisplay;
