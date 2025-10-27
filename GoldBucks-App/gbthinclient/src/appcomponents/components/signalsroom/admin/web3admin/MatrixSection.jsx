import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';


import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import Diversity2Icon from '@mui/icons-material/Diversity2';
import GroupsIcon from '@mui/icons-material/Groups';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';

// MUI
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const compName='MatrixSection';
function MatrixSection() {
	
	const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  

	const [data, setData] = useState([]);

	const fetchData = async () => {


		const size=matrixPlanInfo?.size;
		const level=matrixPlanInfo?.level;

		const communityContAddress=matrixPlanInfo?.comManagerAddress;
		const appConfigAddress=matrixPlanInfo?.appConfigAddress;
		const usdtAddress=matrixPlanInfo?.usdtAddress;

		const STATS_DATA = [
			{
				id: 1, color: 'success.main',name: 'Community Contract Address',
				displayValue: communityContAddress,Icon: AllInclusiveIcon,
			},
			{
				id: 2, color: 'secondary.main',name: 'App Config Address',
				displayValue: appConfigAddress,Icon: GroupsIcon,
			},
			{
				id: 3,color: 'cuaternary.main',name: 'USDT Address',
				displayValue: usdtAddress, Icon: Diversity2Icon,
			},
			{
				id: 4, color: 'info.main',name: 'Matrix Size',
				displayValue: size, Icon: PeopleOutlineIcon,
			},
			{
				id: 5, color: 'success.main',name: 'Matrix Level',
				displayValue: level, Icon: PeopleOutlineIcon,
			},
		
		];

		setData(STATS_DATA);

	}

	useEffect(() => {    
		console.log(compName+": Use effect[matrixPlanInfo] initialising");          
		fetchData();
	}, [matrixPlanInfo]);


	return (
		<>
		    {console.log(compName+': Rendering : ',data)}
			<Grid container
				sx={{
					borderRadius: 1,
					overflow: 'hidden',
					bgcolor: 'background.paper',
					boxShadow: 26,
					'--Grid-borderWidth': '1px',
					borderTop: 'var(--Grid-borderWidth) solid',
					borderLeft: 'var(--Grid-borderWidth) solid',
					borderColor: 'border',
					'& > div': {
						
						borderBottom: 'var(--Grid-borderWidth) solid',
						borderColor: 'border',
					},
				}}
			>
				<Stack p={1}  spacing={3} alignItems="left" >
					{data.map((stat) => (
						// <Grid item xs={12} sm={6} md={3} key={stat.id}>
							<DataSection statData={stat} key={stat.id}/>
						// </Grid>
					))}
				</Stack>

			</Grid>
		</>

	);
}

function DataSection({ statData }) {
	const { name,displayValue, color, Icon } = statData;


	return (
		<Stack p={1} direction="row" spacing={3} alignItems="center" >
			<Icon sx={{ fontSize: 30, color,}} color="disabled"/>
			<span>
				<Typography color={color} variant="h5" textTransform="uppercase">
					{name}
				</Typography>
				{
					(displayValue) && <Typography fontSize={15}>{displayValue}</Typography>
				}

				
			</span>
		</Stack>
	);
}

export default MatrixSection;
