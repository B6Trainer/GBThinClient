import React, { useEffect, useState } from 'react'
import {useSelector,useDispatch} from 'react-redux'

import GroupsIcon from '@mui/icons-material/Groups';
import Diversity2Icon from '@mui/icons-material/Diversity2';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import LocalAtmIcon from '@mui/icons-material/LocalAtm';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

// MUI
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { copyToClipboard2 } from '../utils/util';
import { IconButton } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';


const compName='DBAddressSection';
function DBAddressSection() {
	
	const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  

	const [data, setData] = useState([]);

	
	const fetchData = async () => {

		const comContractAddress=matrixPlanInfo?.comManagerAddress;
		const usdtAddress=matrixPlanInfo?.usdtAddress;
		const imManagerAddress=matrixPlanInfo?.imManagerAddress;
		const imUsdAddress=matrixPlanInfo?.imUsdAddress;

		const STATS_DATA = [
			{
				id: 1,color: 'cuaternary.main',name: 'USDT Address',
				displayValue: usdtAddress, Icon: LocalAtmIcon,
			},
			{
				id: 2, color: 'info.main',name: 'IM-USD Address',
				displayValue: imUsdAddress, Icon: AllInclusiveIcon,
			},
			{
				id: 3, color: 'success.main',name: 'Community Contract Address',
				displayValue: comContractAddress,Icon: GroupsIcon,
			},
			{
				id: 4, color: 'secondary.main',name: 'IM-USD Manager Address',
				displayValue: imManagerAddress,Icon: PeopleOutlineIcon,
			},

			// {
			// 	id: 5, color: 'success.main',name: 'Matrix Level',
			// 	displayValue: level, Icon: PeopleOutlineIcon,
			// },
		
		];

		setData(STATS_DATA);

	}

	const reload = async (e) => {              

		fetchData();
	
	}

	useEffect(() => {    
		console.log(compName+": Use effect[matrixPlanInfo] initialising");          
		fetchData();
	}, [matrixPlanInfo]);


	return (
		<>
		    {console.log(compName+': Rendering : ',data)}

			<Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Typography variant="h4" >
                          Eco System Contract Details                                 
                      </Typography>

                      <IconButton color="primary" aria-label="reload" size="small" title='Refresh'
                          onClick={(e) => reload()}>
                        <RefreshIcon fontSize="inherit" />
                      </IconButton>
            </Stack >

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
			<span >
				<Typography color={color} variant="h5" textTransform="uppercase">
					{name}
				</Typography>
				{
					(displayValue) && 
					<Typography  onClick={() => copyToClipboard2(displayValue)} fontSize={15}>

						{displayValue} {' '} 
						<ContentCopyIcon sx={{ fontSize: 12 }}/>

					</Typography>
				}

				
			</span>
		</Stack>
	);
}

export default DBAddressSection;
