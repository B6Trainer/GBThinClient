
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { matrixTopUpValue_DDOptions } from '@appcomponents/signalsroom/matrix/matrixconfig';




import { FormControl, Grid, IconButton, InputAdornment, InputLabel, LinearProgress, MenuItem, Select, Switch, TextField, Tooltip } from '@mui/material';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TollIcon from '@mui/icons-material/Toll';

import ClearIcon from '@mui/icons-material/Clear';
import DoneIcon from '@mui/icons-material/Done';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PublishIcon from '@mui/icons-material/Publish';
import RefreshIcon from '@mui/icons-material/Refresh';
import TokenIcon from '@mui/icons-material/Token';

import AirplanemodeInactiveIcon from '@mui/icons-material/AirplanemodeInactive';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import SettingsIcon from '@mui/icons-material/Settings';

import WaitingOverlay from '@/utils/elements/WaitingOverlay';

import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import { FUNCTIONAL_ERROR_CODE, SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';
import GoldBoxConfirmationPopup from './goldboxconfirmationpopup';

import GoldBoxAPI from '@appcomponents/api/goldboxapi';

const compName='GoldCard';
const GoldCard = (props) => {

  
  const displayToastMessage = props.displayToastMessage;  
  
  const nodeDetail= props.nodeDetail;


//   useEffect(() => {    
// 	console.log(compName+" Use effect[nodeDetail] initialising ",nodeDetail);     	
//   }, [nodeDetail]);


 

  return (
    <>
        {console.log(compName+': Rendering : ',nodeDetail)}
        
		<BuildGoldCard nodeDetail={nodeDetail} 
						displayToastMessage={displayToastMessage}												
						/>
        
    </>
  );
}


function BuildGoldCard(props) {

	const node=props.nodeDetail;	
	const goldBoxLabel=(node.gold_box_id)?`${node?.gold_box_id} Gold Box`:'';	
	const goldBoxLabelColor=(node.gold_box_id)?`maroon`:'secondary';	
	const goldBoxIconColor=(node.gold_box_id)?`gold`:'secondary';	

	const Icon =TokenIcon;	
	
	const displayToastMessage=props.displayToastMessage;

	const isActive=(node?.gold_box_id)?true:false;	
	const main=0;	
	const bgColor=(isActive)?'background.paper':'border';
	
	
	const [show, setShow] = useState(false);

	return (
		<>
        
		
			<Stack  className='background-glossy' component={Card}	height="100%" p={3} direction="column" spacing={2} bgcolor={bgColor}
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

				<Stack direction="column" alignItems="center" justifyContent="space-between">

					
					{
						(node?.gold_box_id)?
						(
							<>
							
								<Stack direction="row" alignItems="center" justifyContent="space-between">
									<IconButton size="small" title='Gold Box Id'>
										<Icon fontSize='small' sx={{ color: goldBoxIconColor }}/>	
										<Typography ml={1} sx={{ color: goldBoxLabelColor }} textAlign="center" variant="h4">{goldBoxLabel}</Typography>								
									</IconButton>
									{/* {
										show &&
										<Typography textAlign="center" title='Gold Box Id' variant="subtitle1" component="h6">
											{nodeId}
										</Typography>				
									} */}
								
								{
								(show)?
									<Button size="small" variant="contained" startIcon={<ExpandLessIcon />} onClick={()=>setShow(!show)}/>
									:
									<Button size="small" variant="contained" startIcon={<ExpandMoreIcon />} onClick={()=>setShow(!show)}/>
								}
								</Stack>
								{
									show &&
											<>
												<GoldBoxCard node={node} displayToastMessage={displayToastMessage}/>											
											</>

								}
								
							</>
						):
						(
							<>
								<CreateGoldCard nodeId={node.node_id}  displayToastMessage={displayToastMessage}/>
							</>
						)
					}
						
			

				
					
					
				</Stack>

				{/* {
				show &&
						<>

							{
								(node?.gold_box_id)?
								(
									<>
										<GoldBoxCard node={node} displayToastMessage={displayToastMessage}/>
									</>
								):
								(
									<>
										<CreateGoldCard nodeId={node.node_id}  displayToastMessage={displayToastMessage}/>
									</>
								)
							}
							
						</>

				} */}
			</Stack>


			{/* Confirmation modal */}


		
		</>
	);
}

function CreateGoldCard(props) {

	const userInfo = useSelector(state => state.userReducer.userSD);    
	const nodeId=props.nodeId;
	const displayToastMessage=props.displayToastMessage;
	
	const {createGBX} = GoldBoxAPI();
	const [loading, setLoading] = useState(false);
  
	
    const createGoldBox = async () => {
        
        setLoading(true);

        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email,                
				gb_node_id:nodeId,				
            }
        
            const responsedata = await createGBX(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
                
                displayToastMessage(SUCCESS_TOAST,"Gold Box created successfully");                
                console.log(`${compName}: Success on creating GoldBox. `,responsedata.respObject);
				window.location.reload();
            }
            else{

				if(responsedata?.responseCode === FUNCTIONAL_ERROR_CODE){
					displayToastMessage(ERROR_TOAST,`Failed: ${responsedata.responseMessage}`)
				}else{
					displayToastMessage(ERROR_TOAST,"Failed to create Gold Box")
				}
                
                console.error(`${compName}: Unable create Gold Box : `, responsedata);
            }

        }else{
            //setDisplayStatus(false);
            setErrorMessage("User not logged in. Unable to process.");
            console.error(`${compName}: User not logged in. Unable to process. `);
        }
       
        setLoading(false);
       
    }




	return (
		<>
        <WaitingOverlay loading={loading}>
			<Stack direction="row" alignItems="left" justifyContent="flex-start" spacing={2}>

				<Button size={'small'} variant="contained" onClick={(e)=>createGoldBox()} startIcon={<TokenIcon />}>
					Open Gold Box
				</Button> 

				<Typography textAlign="center" alignContent="center" variant="subtitle1">
								{`of Node Id: ${nodeId}`}
				</Typography>

			</Stack>
		</WaitingOverlay>
			
		</>
	);
}

function GoldBoxCard(props) {


	const userInfo = useSelector(state => state.userReducer.userSD)
	
	const node= props.node;	
	const displayToastMessage=props.displayToastMessage;
	
	const {getGoldBox} = GoldBoxAPI();
	
	const [loading, setLoading] = useState(false);
	
	
	const main=0;
	const bgColor='background.paper';
	
	const [gbxDetail, setGbxDetail] = useState();   
	const [comBoxDetail, setComBoxDetail] = useState();   
	

	const [joinConfirmationModal, setJoinConfirmationModal] = useState(false); 
	
    const openJCModal = async () => {   		             
        setJoinConfirmationModal(true);
    }

    const closeJCModal = async (response) => {       
		
		setJoinConfirmationModal(false);
		if(response){
			getGoldBoxDetails()
		}            
        
    }


	const getGoldBoxDetails = async () => {
    
		if(node){
			displayToastMessage(ERROR_TOAST,"Node details unavailable to proceed ");
        }

		setLoading(true);
		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			gold_box_id: node?.gold_box_id
		};
	
		const responsedata = await getGoldBox( requestBody);
		let result=false;
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			let respObj=responsedata.respObject;
			
			setGbxDetail(respObj?.gold_box);	
			setComBoxDetail(respObj?.node_addon_rewards);
		
			displayToastMessage(SUCCESS_TOAST,"Gold Box refreshed!");
			result= true;
		}else{
			console.error("Gold Box refresh request failed: " + responsedata.responseMessage);
			displayToastMessage(ERROR_TOAST,"Gold Box refresh request failed: "+responsedata.responseMessage);
			result= false;
		}

		setLoading(false);
		
		return result;
	};




	return (
		<>
			{console.log(compName+': Rendering : ',gbxDetail,node)}
			<WaitingOverlay loading={loading}>
				<Stack 	height="100%" p={2} direction="column" spacing={2} bgcolor={bgColor}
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

			        {loading &&  <LinearProgress color={'primary'} />}
					

					<Stack direction="row" spacing={2} >

							<Typography textAlign="center" alignContent="center" title='Gold Box Id' variant="subtitle1">
								{`Node Id: ${node?.node_id}`}
							</Typography>
						<IconButton size="small" title='Refresh GoldBox' onClick={() => getGoldBoxDetails()}>
							<RefreshIcon fontSize='small' color="info"/>					
							<Typography ml={1} textAlign="center" color='primary' variant="body2">
								{'Refresh '}
							</Typography>
						</IconButton> 

					</Stack>

					<Divider variant="middle" />

					{
						(gbxDetail)?
						(
							<>
								<GoldBoxCardLive gbxDetail={gbxDetail} openJCModal={openJCModal}/>
								<Divider variant="middle" />
								<ComBoxCard comBoxDetail={comBoxDetail} />
								<Divider variant="middle" />	
									<AutoPilotSection cardItem={gbxDetail} displayToastMessage={displayToastMessage}/>
								<Divider variant="middle" />
							</>
						)
						:
						(
							<>
								<Stack direction="column" spacing={2} onClick={() => getGoldBoxDetails()} >
									<Typography ml={1} textAlign="center" color={'text.primary'} variant="body1">
												{'Click refresh to check the Gold box details.'}
									</Typography>
								</Stack>	

							</>
						)
					}
					
					

				</Stack>
			</WaitingOverlay>
			{joinConfirmationModal && <GoldBoxConfirmationPopup closePopup={closeJCModal} 
															message={`Enter the gold amount to upgrade Gold Box !`}
															displayToastMessage={displayToastMessage}
															goldBoxDetail={gbxDetail}

				/>}

		
		</>

	);
}

function GoldBoxCardLive(props) {
	
	const openJCModal= props.openJCModal;
	const gbxDetail=props?.gbxDetail;	

	const rewardCapacity=gbxDetail?.reward_capacity;
	const flushRewardCapacity=gbxDetail?.flush_reward_capacity;
	const totalRewardCapacity=rewardCapacity+flushRewardCapacity;

	return (
		<>
			{console.log(compName+': Rendering : ',gbxDetail)}
			<Stack direction="row" spacing={1} >
						
				<IconButton size="small" title='Gold Box Id'>											
					<Typography textAlign="center" variant="h4" paddingLeft={2} 
							color={'text.primary'} style={{ textDecoration: "underline" }}>
						{`Gold Box Rewards: `} 				
					</Typography>						
				</IconButton>

			</Stack>
			{
				(gbxDetail)&&			
				<>
					<Stack direction="column" spacing={0}>

						<Grid item xs={12} sm={12} md={12} >

							<Feature title={`Rewards Earned: `}  
									value={gbxDetail?.rewards_earned} 
									copyContent={gbxDetail?.rewards_earned}
									icon={<TokenIcon sx={{color: 'yellow !important',}}/>}/>

						</Grid>

						<Grid item xs={12} sm={12} md={12} >

								<Feature title={`Gold Box Value: `}  
											value={gbxDetail?.upgrade_value} 
											copyContent={gbxDetail?.upgrade_value}
											icon={<TokenIcon sx={{color: 'yellow !important',}}/>}/>

						</Grid>

						<Grid item xs={12} sm={12} md={12} >

								<Feature title={`Reward Capacity: `}  
											value={totalRewardCapacity} 
											copyContent={totalRewardCapacity}
											icon={<TokenIcon sx={{color: 'yellow !important',}}/>}/>

						</Grid>

						<Grid item xs={12} sm={12} md={12} >

								<Feature title={`Rewards Missed: `}  
											value={gbxDetail?.rewards_missed} 
											copyContent={gbxDetail?.rewards_missed}
											icon={<TokenIcon sx={{color: 'yellow !important',}}/>}/>

						</Grid>

					</Stack>

					<Button size="small" variant="contained" endIcon={<PublishIcon />} onClick={()=>openJCModal()}>
						{`Upgrade Gold Box`}
					</Button>
	
				</>
			}

		
		</>

	);
}

function ComBoxCard(props) {
		
	const comBoxDetail=props?.comBoxDetail;
	
	return (
		<>
			{console.log(compName+': Rendering : ',comBoxDetail)}
			<Stack direction="row" spacing={1} >
						
				<IconButton size="small" title='Gold Box Id'>											
					<Typography textAlign="center" variant="h4" paddingLeft={2} 
							color={'text.primary'} style={{ textDecoration: "underline" }}>
						{`Community Rewards:`} 				
					</Typography>						
				</IconButton>
			</Stack>
			{
				(comBoxDetail)&&			
				<>
					<Stack direction="column" spacing={0}>


						<Grid item xs={12} sm={12} md={12} >
							<Feature title={`Direct Ref Rewards Earned: `}  
									value={comBoxDetail?.drf_rewards_earned} 
									copyContent={comBoxDetail?.drf_rewards_earned}
									icon={<TokenIcon sx={{color: 'yellow !important',}}/>}/>

						</Grid>

						<Grid item xs={12} sm={12} md={12} >
								<Feature title={`Level Rewards Earned: `}  
											value={comBoxDetail?.level_rewards_earned} 
											copyContent={comBoxDetail?.level_rewards_earned}
											icon={<TokenIcon sx={{color: 'yellow !important',}}/>}/>

						</Grid>

						<Grid item xs={12} sm={12} md={12} >
								<Feature title={`Direct Ref Rewards Missed: `}  
											value={comBoxDetail?.drf_rewards_missed} 
											copyContent={comBoxDetail?.drf_rewards_missed}
											icon={<TokenIcon sx={{color: 'yellow !important',}}/>}/>

						</Grid>

						<Grid item xs={12} sm={12} md={12} >
								<Feature title={`Level Rewards Missed: `}  
											value={comBoxDetail?.level_rewards_missed} 
											copyContent={comBoxDetail?.level_rewards_missed}
											icon={<TokenIcon sx={{color: 'yellow !important',}}/>}/>

						</Grid>

					</Stack>


				</>
			}

		
		</>

	);
}

function AutoPilotSection(props) {

	const userInfo = useSelector(state => state.userReducer.userSD)
	const cardItem=props.cardItem;
	const [newAPTopupLevel, setNewAPTopupLevel] = useState(cardItem?.auto_pilot_topup_value);  
	const [isOn, setIsOn] = useState(cardItem?.auto_pilot == 1);
	const [apTopupLevel, setAPTopupLevel] = useState(cardItem?.auto_pilot_topup_value );
	const [editAutoPilot, setEditAutoPilot] = useState(false);   


	const [formData, setFormData] = useState(cardItem);
	const saveFormData = ( name, value) => {
	  console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
	  setFormData((prevSelItem) => ({
	  ...prevSelItem,[name]: value,
	  })); 
	};

	const displayToastMessage=props.displayToastMessage;
	const {updateAutoPilot} = GoldBoxAPI();

		
	const saveAPSetting = async () => {
		var updateSuccess= await updateAPSetting();
		if( updateSuccess){
			setEditAutoPilot(false);
		}

	}

	const cancelAPSetting = async () => {

		setNewAPTopupLevel(cardItem?.auto_pilot_topup_value);
		setIsOn(cardItem?.auto_pilot == 1);
		setEditAutoPilot(false);
	}


	const updateAPSetting = async () => {
    
		if(isOn){

			if(!newAPTopupLevel || newAPTopupLevel== null || newAPTopupLevel == ''){	
				displayToastMessage(ERROR_TOAST,"Please enter a valid Top up Level");
				return false;
			}
	
			if(parseInt(newAPTopupLevel) <= parseInt(cardItem?.upgradeValue)){	
				displayToastMessage(ERROR_TOAST,"Set Auto Pilot Topup value higher than current gold box value");
				return false;
			}

			formData.auto_pilot_topup_value=newAPTopupLevel;
	
		}
		

		formData.auto_pilot=(isOn)?1:0;
	
		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			gold_box: formData,
			update_type:'APU'
		};
		  
		return await sendUpdate( requestBody);      
	
	  };

	  const sendUpdate = async (requestBody) => {

		const responsedata = await updateAutoPilot( requestBody);
	  
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			displayToastMessage(SUCCESS_TOAST,"Success! "+responsedata.responseMessage);
			return true;
		}else{
			console.error("Auto Pilot update Request failed: " + responsedata.responseMessage);
			displayToastMessage(ERROR_TOAST,"Update failed! "+responsedata.responseMessage);
			return false;
		}
	
	  };

	  useEffect(() => {    
		console.log(compName+" Use effect[isOn] initialising ",isOn);     
	   
	  }, [isOn]);


	return (
		<>
			{console.log(compName+': Autopilot Rendering : ',cardItem)}

			<Stack direction="row" alignItems="center" justifyContent="space-between">
				
				<Tooltip title="Auto Pilot Status">
					<IconButton size="small">
							
						<Typography textAlign="center" variant="h5" component="h6">
							{`Auto Pilot Status: `} 				
							{
								(cardItem?.auto_pilot == 1)?
								(
									<>
										<Stack direction="row" alignItems="center" justifyContent="flex-start" spacing={1}>
											<FlightTakeoffIcon fontSize='small' sx={{color:'lightgreen'}}/>	
											<Typography textAlign="center" variant="h5" component="h6" sx={{color:'green'}}>
												On	
											</Typography>							
										</Stack>
										
									</>
								)
								:
								(
									<>
										<Stack direction="row" alignItems="center" justifyContent="flex-start" spacing={1}>
										<AirplanemodeInactiveIcon fontSize='small' sx={{color:'red'}}/>	
										<Typography textAlign="center" variant="h5" component="h6" sx={{color:'red'}}>
											Off
										</Typography>							

										</Stack>
										
									
									</>
								)
							}
						</Typography>
						
					</IconButton> 
				</Tooltip>



			</Stack>

			<Stack direction="row" alignItems="center" justifyContent="space-between">

				{

					(editAutoPilot)?
					(
					<>

						<Grid item xs={12} sm={6} md={6} spacing={2}>

							<Stack direction="row" spacing={1}>
							<Typography variant="body2" alignContent={'center'}>{isOn ? 'AutoPilot ON' : 'AutoPilot OFF'}</Typography>
							{/* Switch to toggle the dropdown */}
							<Switch
								checked={isOn}
								onChange={(e) => setIsOn(e.target.checked)}
								inputProps={{ 'aria-label': 'Toggle Dropdown' }}
								color="default"
								sx={{
									'& .MuiSwitch-thumb': {
									backgroundColor: isOn ? 'green' : 'gray',
									},
									'& .MuiSwitch-track': {
									backgroundColor: isOn ? 'lightgreen' : '#ccc',
									},
								}}
								/>
							</Stack>
							<Stack direction="row" marginTop={1} spacing={1}>

							
							{/* Dropdown appears only when switch is ON */}
							
								{/* <FormControl sx={{ minWidth: 140 }} variant="outlined" size="small">
									<InputLabel id="top-up-select-label">Auto Pilot TopUp Level</InputLabel>
									<Select
										labelId="top-up-select-label"
										value={newAPTopupLevel}
										onChange={(e) => setNewAPTopupLevel(e.target.value)}
										label="Auto Pilot Top Up Level"
										disabled={!isOn} 
									>
										{filteredOptions.map((option) => (
										<MenuItem key={option.code} value={option.code}>
											{option.displayValue}
										</MenuItem>
										))}
									</Select>
								</FormControl> */}

								{
									(isOn) &&
									<>
										<TextField  label="Gold Amount" size='small' onChange={(e) => setNewAPTopupLevel(e.target.value)}
											value={newAPTopupLevel}
											name='name' variant="outlined" fullWidth
											type="number"
											InputProps={{
												startAdornment: (
												<InputAdornment position="start">
												<TollIcon />
												</InputAdornment>
												),
												inputProps: {
												autoComplete: 'off',
												maxLength: 10,
												step: "1", // Increment by 0.01 for decimal input
												min: "0", // Set minimum value
												max: "99999.99", // Set maximum value to control input range
												pattern: "^[0-9]*\\.?[0-9]{0,0}$", // Restrict to 2 decimals
												},
											}}
										/>
							


									
									</>
								}

										<IconButton alignItems="center" size="small" title='Save AutoPilot Setting' onClick={() => saveAPSetting()}>
											<DoneIcon fontSize='small' sx={{color:'green'}}/>							
										</IconButton>

										<IconButton alignItems="center" size="small" title='Cancel' onClick={() => cancelAPSetting()}>
											<ClearIcon fontSize='small' sx={{color:'red'}}/>							
										</IconButton>  
							
							</Stack>
																
						</Grid>
						
					</>)
					:
					(<>
					
						<Button size={'small'} variant="contained" onClick={(e)=>setEditAutoPilot(true)} startIcon={<SettingsIcon />}>
							Edit Auto Pilot
						</Button> 

						<Typography textAlign="center" variant="h5" component="h6">
							{`Auto Pilot Value: ${(Number(cardItem?.auto_pilot_topup_value))}`} 
						</Typography>
					
					</>)

				}

			</Stack>
		
		</>
		
	);
}


function Feature({ title,value,copyContent, icon, addSX, ...props }) {
	return (
		<Stack
			direction="row"
			spacing={2}
			alignItems="center"
			sx={{
				transition: 'transform .3s',
				'&:hover': {
					transform: 'translateX(10px)',
					'& .MuiTypography-root': {
						color: (theme) => theme.palette.secondary.dark,
					},
				},
				...addSX,
			}}
			{...props}
		>

      {icon}
			
			<Typography variant="subtitle1" >
				{title}
			</Typography>
      		<Typography variant="h4">
				{value}
			</Typography>


		</Stack>
	);
}


export default GoldCard;
