import { useEffect, useState } from 'react';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';

import PostAddIcon from '@mui/icons-material/PostAdd';
import BarChartIcon from '@mui/icons-material/BarChart';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';

import CardHeader from '@basecomponents/cardHeader';

import { Alert, Divider, Icon } from '@mui/material';


import MatrixPublicAPI from '@/appcomponents/components/api/matrixpublicapi';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import LaunchIcon from '@mui/icons-material/Launch';

import { IconButton } from '@mui/material';

import { matrixRewards_DDOptions } from '@/appcomponents/components/signalsroom/matrix/matrixconfig';
import { ERROR_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import TimeAgo from '@/utils/timeutils/TimeAgo';
import TxnHashLink from '@/appcomponents/components/utils/TxnHashLink';

const ACTIVITIES_DATA = [
	{
		title: 'Report has been updated',
		color: 'info.main',
		Icon: BarChartIcon,
	},
	{
		title: 'Achievement Unlocked',
		color: 'success.main',
		Icon: MilitaryTechIcon,
	},
	{
		title: 'Added new images',
		color: 'warning.main',
		Icon: ImageOutlinedIcon,
	},
	{
		title: 'Report has been updated',
		color: 'tertiary.main',
		Icon: PostAddIcon,
	},
];

const compName='ActivitiesCard';
function ActivitiesCard(props) {

	
	const pageName="Node Earnings"
	const node = props?.node;  	
	const nodeEarnings = props?.nodeEarnings;  	
	const selectedNode=node?.node_id;
  	
	const {getNodeEarningsList} = MatrixPublicAPI();
  
	const [dataList, setDataList] = useState();
	const [fetchStatus, setFetchStatus] = useState(false);
  
	const fetchData = async () => {
  
		  const responsedata = await getNodeEarningsList({                                             
											  node_id:selectedNode,                                                      
											});
  
  
		  if( responsedata.responseCode === SUCCESS_CODE){
			  
			setDataList( responsedata.respObject.node_earnings_list);   
			setFetchStatus(true);
			console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);
  
		  }
		  else{
			setFetchStatus(false);			
			console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
		  }
	 
  
	}
  
	useEffect(() => {    
	  
	  console.log(compName+": Use effect[selectedNode] initialising");    
	  fetchData();
  
	}, [selectedNode]);

  
	useEffect(() => {        
	  console.log(compName+": Use effect[dataList] initialising ",dataList);    
	}, [dataList]);
	
	return (
		<Card>
			<CardHeader
				title="Last 10 Rewards Received"
				size="small"
				sx={{
					mb: 2,
				}}
				// subtitle="Last activity was 1 hour ago"
			/>
			<Stack direction="column" spacing={0}>
				{dataList?.slice(0, 10).map((event, index) => (
					<ActivityListItem key={index} event={event} />
				))}
			</Stack>
		</Card>
	);
}

function ActivityListItem(props) {

	const row=props.event;

	const color = 'gold';
	return (

		<>
		
		<Stack
			direction="row"
			position="relative"
			spacing={2}
			overflow="hidden"			
			alignItems={'center'}
			sx={{
				'&::before': {
					content: '""',
					position: 'absolute',
					top: 0,
					left: 25,
					height: '100%',
					borderLeft: 2,
					borderColor: (theme) => theme.palette.border,
				},
			}}
		>
			<TxnHashLink txn={row.txn_hash}/>
			<Stack spacing={0.5} pt={1}>
				<Typography variant="h6">{`${row.member_node_id_new} upgraded`}</Typography>
				<Typography variant="body2">{`Reward amount: ${row.rewards_amount} USDT`}</Typography>
				<Typography variant="body2" color="text.secondary">
					{matrixRewards_DDOptions.find(option => 
                          option.code === row.rewards_type)?.displayValue}
				</Typography>
				<Typography variant="subtitle2"><TimeAgo inputDate={row.createdDate} /></Typography>
			</Stack>


		</Stack>

		<Divider sx={{ borderColor: 'primary.light', my: 1 }} />
		
		</>

	);
}

export default ActivitiesCard;
