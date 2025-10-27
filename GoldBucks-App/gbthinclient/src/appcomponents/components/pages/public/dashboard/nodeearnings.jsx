import React,{ useState ,useEffect} from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Button, IconButton } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import GroupsIcon from '@mui/icons-material/Groups';
import MoveUpIcon from '@mui/icons-material/MoveUp';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StorefrontIcon from '@mui/icons-material/Storefront';

import CardHeader from '@basecomponents/cardHeader';


const TOTAL_REWARDS = [
	{
		rewardname: 'Total Bonus',
		bgcolor: 'tertiary.dark',
		source: 'From your Direct Referral',
		hex: '#0F468B',

		datakey: 'total_earnings',
		desc: 'Total earnings made from all the different mining bonuses'
	},

];


const GOLDSLOT_REWARDS = [
	{
		rewardname: 'Direct Mining Bonus',
		bgcolor: 'tertiary.dark',
		source: 'From your Direct Referral',
		hex: '#0F468B',

		datakey: 'topup_dr',
		desc: 'Receive Direct Mining Bonus for every new member referred by you'
	},
	{
		rewardname: 'Level Mining Bonus',
		bgcolor: 'tertiary.dark',
		source: 'From your Team',			
		hex: '#84B5F1',

		datakey: 'topup_l',
		desc: 'Receive Level Mining Bonus on every slot booked by your network member'
	}
	,
	{
		rewardname: 'Upgrade Mining Bonus',
		bgcolor: 'tertiary.dark',
		source: 'From your Team',			
		hex: '#84B5F1',

		datakey: 'topup_spl',
		desc: 'Receive placement bonus for every slot booked by your network member'
	}
];

const REWARDS = [
	{
		title: 'Total Bonus',
		rewardCategory: TOTAL_REWARDS,
	},

	{
		title: 'Gold Slot Bonus',
		rewardCategory: GOLDSLOT_REWARDS,
	},
];

const main=0;



const compName='NodeEarnings';
function NodeEarnings(props) {

	const [nodeEarnings, setNodeEarnings] = useState(props.nodeEarnings);
	const { getNodeData } = props;


	useEffect(() => {
		// Call getNodeData to fetch the data
		if(getNodeData){
			const data = getNodeData();
			setNodeEarnings(data); // Update state with fetched data
		}

	  }, []); // Empty dependency array means this runs once after initial render
	
	  const handleInstaClick = (e) => {
		e.preventDefault();
		//window.open(instaLink, '_blank')
		
	};
	
	const [show, setShow] = useState(false);
	

	return (
		<>
			{console.log(`${compName}: Rendering .... `,nodeEarnings)}
			<Stack spacing={3}>

				<Card className='background-glossy'  type="section">

	
				<Grid container spacing={2}   mb={5}>
						<Grid item xs={12} sm={12} md={4}>
							<Stats title={'Total Earnings'} earningname={'Total Earnings'} earningAmount={nodeEarnings.total_earnings} 
								clickFunction={handleInstaClick}  displayicon={EmojiEventsIcon}/>
						</Grid>

					</Grid>
						
					<Stack component={Card} direction="column" spacing={1} >


						<Typography textAlign="center" variant="h5" color={'text.primary'} component="h6">
								{`Community Earnings`} 				
						</Typography>	<br/>
						{
						(show)?
							<Button size="small" variant="contained" startIcon={<ExpandLessIcon />} onClick={()=>setShow(!show)}/>
							:
							<Button size="small" variant="contained" startIcon={<ExpandMoreIcon />} onClick={()=>setShow(!show)}/>
						}


						<Grid container spacing={2}  mb={5}>
						{
						(show) &&
							<>
								<Grid item xs={12} sm={12} md={3}>
									<Stats title={'Community Earnings'} earningname={'Direct Mining'} earningAmount={nodeEarnings.topup_dr} 
										clickFunction={handleInstaClick}  displayicon={PersonIcon}/>
								</Grid>

								<Grid item xs={12} sm={12} md={3}>
									<Stats title={'Community Earnings'} earningname={'Level Mining'} earningAmount={nodeEarnings.topup_l} 
										clickFunction={handleInstaClick}  displayicon={GroupsIcon}/>
								</Grid>

								<Grid item xs={12} sm={12} md={3}>
									<Stats title={'Community Earnings'} earningname={'Upgrade Mining'} earningAmount={nodeEarnings.topup_spl} 
										clickFunction={handleInstaClick}  displayicon={MoveUpIcon}/>
								</Grid>

								<Grid item xs={12} sm={12} md={3}>
									<Stats title={'Community Earnings'} earningname={'Affiliate Mining'} earningAmount={nodeEarnings.affdir_ref} 
										clickFunction={handleInstaClick}  displayicon={StorefrontIcon}/>
								</Grid>
							
							</>
						}


					</Grid>
					</Stack>
				</Card>

			</Stack>
		</>
	);
}

const Stats = (props) => {

    const title=props.title;
    const earningname=props.earningname;
	const earningAmount=props.earningAmount;
	const roundedEarningAmount = (earningAmount)?earningAmount.toFixed(2):0;
    const clickFunction=props.clickFunction;
    const DisplayIcon= props.displayicon;
  
    return (
     <>
        <div onClick={clickFunction}>

            <Stack component={Card} direction="column" spacing={1} 
                            sx={{                                
                            alignContent:'center',
                            overflow: 'visible',
                            transition: 'all 0.5s',
                            position: 'relative',
                            border: 1,
                            borderColor: 'primary.main',
                            '&:hover': {
                                transform: 'translateY(-10px)',
                            },
                            }}
                        >

                    <IconButton size="small" title={title}>
                        <IconButton size="small"  color="text.primary">
                            <DisplayIcon fontSize='small'/>					
                        </IconButton>			
						<Stack direction="column" spacing={1} >
						<Typography textAlign="center" variant="h5" color={'text.primary'} component="h6">
						    {`${earningname}`} 				
						</Typography>		
						<Typography textAlign="center" variant="h5" color={'text.primary'} component="h6">
						    {`${roundedEarningAmount}`} 				
						</Typography>	
						</Stack>		

				
					</IconButton>  
    

    
            </Stack>

        </div>
  
  
     </>
  
  
    )
}

function RewardBox(props) {
	const { rewardname, bgcolor, desc, source, datakey } = props.rewardData;
	const nodeEarnings=props.nodeEarnings;
	return (
		<>

			<Stack component={Card}	height="100%" width={220} p={1} direction="column" spacing={2} 
				sx={{
					overflow: 'visible',
					transition: 'all 0.5s',
					position: 'relative',
					border: main ? 2 : 0,
					borderColor: main ? 'primary.main' : 'border',
					'&:hover': {
						transform: 'translateY(-10px)',
					},
				}}
			>
			<Box
				width={200}
				height={300}
				// bgcolor={bgcolor}
				borderRadius={5}
				display="grid"
				justifyContent="center"
				alignItems="center"
			>
				<Typography p={2} justifyContent={'center'}
					variant="h4" >
					{rewardname}
				</Typography>

				<Typography p={2} justifyContent={'center'}
					variant="h4" >
					{nodeEarnings[datakey]} USDT
				</Typography>

				<Typography p={1} variant="body1">{desc}</Typography>
			</Box>
			<Stack mt={2} direction="row" justifyContent="space-between" alignItems="baseline">
				<Typography variant="caption">{source}</Typography>
				
			</Stack>
			</Stack>
		</>
	);
}

function TypographyCard({ children }) {
	return (
		<Card
			variant="outlined"
			sx={{
				'&:hover': {
					boxShadow: 26,
				},
			}}
		>
			{children}
		</Card>
	);
}



export default NodeEarnings;
