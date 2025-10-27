import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'
import useAutoCounter from '@hooks/useAutoCounter';

import GroupsIcon from '@mui/icons-material/Groups';
import Diversity2Icon from '@mui/icons-material/Diversity2';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import RocketIcon from '@mui/icons-material/Rocket';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

// MUI
import { Stack, Grid, LinearProgress, Rating, Typography, Card, CardHeader } from '@mui/material';
import { IconButton } from '@mui/material';

import AppUtil from '@/utils/helpers/apputils';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import BlinkingButton from '@/utils/elements/BlinkingButton';
import MatrixAPI from '@/appcomponents/components/api/matrixapi';
import { ERROR_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import { CASH_REWARD } from '@/appcomponents/components/signalsroom/matrix/matrixconfig';

const compName='NodeSummarySection';
function NodeSummarySection(props) {

	const { generateNodeReferral} = AppUtil();   
	
	const nodeSummary=props?.nodeSummary;
	const node=nodeSummary?.node;
	const inactiveCount=nodeSummary?.team_count-nodeSummary?.team_active_count;

	const refURL = generateNodeReferral(node?.id); 
	const isActive=(node?.status == 'A')?true:false;

	const nodeColor=(isActive)?'cuaternary.main':'warning.light';
	const bgColor=(isActive)?'background.paper':'border';

	const STATS_DATA = [

		{
			id: 2,
			color: 'secondary.main',
			name: 'My Network Size',
			total: nodeSummary?.team_count,
			Icon: GroupsIcon,
		},
		{
			id: 3,
			color: 'cuaternary.main',
			name: 'Active Metizens',
			total: nodeSummary?.team_active_count,
			Icon: Diversity2Icon,
		},
		{
			id: 4,
			color: 'text.secondary',
			name: 'Inactive Metizens',
			total: inactiveCount,
			Icon: PeopleOutlineIcon,
		},
	
	];

	return (
		<>
		    {/* {console.log(compName+': Rendering : ',node)} */}

			<Grid container spacing={3}>

					<Grid item  xs={12} sm={12} md={12} order={{xs: 2,sm: 1,md: 1,}}>
					{/* <Stack direction="row" spacing={2} p={1} justifyContent="center" > */}
						<Stack direction="column" spacing={2} justifyContent="center" >
							<Card>
							<CardHeader title="My Network Stats" size="small" />
							<Stack direction="row" spacing={2} justifyContent="center" >
							<Grid item xs={12} sm={6} md={3} >						
					
								{STATS_DATA.map((stat) => (
									
										<NetworkStatSection statData={stat} bgcolor={'text.hint'} key={stat.id}/>
									
								))}
							</Grid>
							</Stack>
							</Card>
						</Stack>

						<Card >
							<NodeBonus nodeSummary={nodeSummary} />
						</Card>
						
					</Grid>



		
				</Grid>	
		</>

	);
}

function NetworkStatSection({ statData , bgColor }) {
	const { name,displayValue, total, color, Icon } = statData;
	const counter = useAutoCounter({
		limiter: total,
		increment: 10,
		interval: 10,
	});

	return (


			<Stack p={1} direction="row" spacing={3} alignItems="center" bgcolor={bgColor}>
			<Icon
				sx={{
					fontSize: 25,
					color,
				}}
				
			/>
			<span>
				<Typography color={color} variant="h6" textTransform="uppercase">
					{name}
				</Typography>
				{
					(displayValue) && <Typography fontSize={15}>{displayValue}</Typography>
				}
				{
					(!displayValue) && <Typography fontSize={15}>{counter.toLocaleString()}</Typography>
				}
				
			</span>
		</Stack>


	);
}


function NodeBonus( props ) {
	
	const userInfo = useSelector(state => state.userReducer.userSD);	
	const walletInfo = useSelector(state => state.userReducer.walletInfoSD);

	const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
  
  
	const displayToastMessage = (variant, message) => {

	if(variant ==null){
		setVariant(null);
		setToastMessage(null);
	}else{
		setVariant(variant);
		setToastMessage(message);
	}	  
	  setToggleMessage(!toggleMessage);
	};

	//const color='Green';
	const nodeSummary=props?.nodeSummary;
	const node=nodeSummary?.node;	
	const level1Count=nodeSummary?.level_1_count;
	const level2Count=nodeSummary?.level_2_count;
	const directRefCount=nodeSummary?.direct_ref_count;

	const level1Max=3;
	const level2Max=9;
	const dirRefMax=3;

	const rewardAchieved=(directRefCount>=dirRefMax && level2Count>=level2Max)
	const l1RewardAchieved=(level1Count>=level1Max);
	const l2RewardAchieved=(level2Count>=level2Max);
	const drRewardAchieved=(directRefCount>=dirRefMax);

	const level1Color=(l1RewardAchieved)?'success.dark':'warning.main';
	const level2Color=(l2RewardAchieved)?'success.dark':'warning.main';
	const drColor=(drRewardAchieved)?'success.dark':'warning.main';

	const  Icon = AccessibilityNewIcon;
	//const series 

	const {claimReward} =MatrixAPI()

	const claimTheReward = async () => {
	
		
		if(userInfo?.email !=null){
	
			// Fetch the node details
			if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
				displayToastMessage(ERROR_TOAST,'Please connect your wallet.');
				console.warn(`${compName}: Unable to fetch details as User wallet address is empty: ` , walletInfo?.walletAddress);
				return;
			}
			
			var request = {
				email:userInfo?.email,
				wallet_address:walletInfo?.walletAddress, 
				node_id:node?.id,
				reward_id: CASH_REWARD  
			};

			
			const responsedata = await claimReward(request);
	
	
			if( responsedata.responseCode === SUCCESS_CODE){				
			   setFormData( responsedata.respObject.node_summary_list);   	
			   console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);
			}
			else{
			   console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);	
			   displayToastMessage(ERROR_TOAST,responsedata.responseMessage);	
			}	
			
	
		}else{			
			displayToastMessage(ERROR_TOAST,"Unable to fetch details.");
			console.error(`${compName}: Unable to fetch details. `);
		}
	   
	}

	return (
		<>
			    {console.log(compName+': Rendering : ')}
				<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
				<Grid item xs={12} sm={6} md={12} >						
				<Stack direction="column" height="100%" spacing={1} p={1} justifyContent="center" alignItems="center">
					<Typography variant="subtitle1" color="warning.light" fontSize={30} lineHeight={1}>
						Bonus Reward
					</Typography>

					<Stack direction="column" height="100%" spacing={2} p={1} justifyContent="center" >
						<Grid item xs={12} sm={6} md={12}   justifyContent={'center'}>
						<Typography variant="subtitle2" textTransform="uppercase" color={drColor}>
							{` My Direct Referral :  (${directRefCount}/${dirRefMax})`} 	
						</Typography>
						
						<Rating name="level-1" readOnly size="medium" 
							value={directRefCount} max={dirRefMax}				
							icon={<Icon sx={{ color: 'success.200' }}  />}
							emptyIcon={<Icon color="disabled" />}
						/>

						</Grid>
					</Stack>

					<Stack direction="column" height="100%" spacing={2} p={1} justifyContent="center" >
						<Grid item xs={12} sm={6} md={12}   justifyContent={'center'}>
						<Typography variant="subtitle2" textTransform="uppercase" color={level1Color}>
							{` Meta Level - 1 :  (${level1Count}/${level1Max})`} 	
						</Typography>
						
						<Rating name="level-1" readOnly size="medium"
							value={level1Count} max={level1Max}				
							icon={<Icon sx={{ color: 'success.200' }}  />}
							emptyIcon={<Icon color="disabled" />}
						/>

						</Grid>
					</Stack>

					<Stack direction="row" height="100%" spacing={2} p={0} >
						<Grid item xs={12} sm={6} md={12} >
						<Typography variant="subtitle2" textTransform="uppercase" justifyContent={'center'}  alignContent={'center'} color={level2Color}>
						{` Meta Level - 2 :  (${level2Count}/${level2Max})`}
						</Typography>
						
						<Rating name="level-2" readOnly size="medium"
							value={level2Count} max={level2Max}				
							icon={<Icon sx={{ color: 'success.200' }} />}
							emptyIcon={<Icon fontSize="inherit" color="disabled" />}
						/>
						</Grid>				

					</Stack>

					{
						(!rewardAchieved) ?
						(<>
							<Typography variant="subtitle2"  color="text.tertiary" pb={2}>
								<Typography variant="subtitle2"  color="success.main" pb={2}>
									Complete the level to claim the Rewards!
								</Typography>
								<BlinkingButton onClick={claimTheReward} >Rewards are waiting for you..  </BlinkingButton>
							</Typography>
						
						</>)
						:
						(<>
							<Typography variant="subtitle2"  color="success.main" pb={2}>
							Hurray !!! You have unlocked your BONUS REWARD. Click here to redeem it.
							</Typography>
							<BlinkingButton onClick={claimTheReward}>Claim Reward </BlinkingButton>
						
						</>)
						
					}


					{/* {series.map(({ percentage, name, color }, i) => (
						<div
							style={{
								width: '100%',
							}}
							key={i}
						>
							<Typography variant="body2" color="text.secondary" gutterBottom>
								{name} {percentage}%
							</Typography>
							<LinearProgress
								variant="determinate"
								color={color}
								value={percentage}
								sx={{
									height: 5,
									backgroundColor: 'background.default',
								}}
							/>
						</div>
					))} */}
				</Stack>
				</Grid>
		</>

		
	);
}

export default NodeSummarySection;
