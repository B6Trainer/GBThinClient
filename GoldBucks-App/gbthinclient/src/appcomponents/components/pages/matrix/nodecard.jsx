import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Switch, MenuItem, FormControl, Select, InputLabel } from '@mui/material';

import { matrixTopUpLevel_DDOptions2, matrixTopUpValue_DDOptions } from '@appcomponents/signalsroom/matrix/matrixconfig';
import { maskWalletAddress, validateWalletAddress } from '@appcomponents/web3/web3util';

import { copyToClipboard2 } from '@appcomponents/utils/util';

import PersonAddIcon from '@mui/icons-material/PersonAdd';

import { Grid, IconButton, TextField, Tooltip } from '@mui/material';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import BadgeTwoToneIcon from '@mui/icons-material/BadgeTwoTone';
import ClearIcon from '@mui/icons-material/Clear';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DoneIcon from '@mui/icons-material/Done';
import EscalatorIcon from '@mui/icons-material/Escalator';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TelegramIcon from '@mui/icons-material/Telegram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import BeenhereIcon from '@mui/icons-material/Beenhere';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import RefreshIcon from '@mui/icons-material/Refresh';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';

import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import AirplanemodeInactiveIcon from '@mui/icons-material/AirplanemodeInactive';
import SettingsIcon from '@mui/icons-material/Settings';

import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import AppUtil from '@/utils/helpers/apputils';
import MatrixAPI from '@appcomponents/api/matrixapi';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import { FUNCTIONAL_ERROR_CODE, SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';
import BuyConfirmationPopup from './buyconfirmationpopup';
import NodeSlots from './nodeslots';
import { FaceBookLink, InstagramLink, telegramLink, TwitterLink, Website, youtubeLink } from '@/utils/constants/appconstants';
import MediaUtil from '@/utils/helpers/mediautils';

const compName='NodeCard';
const NodeCard = (props) => {

  const userInfo = useSelector(state => state.userReducer.userSD)
  const displayToastMessage = props.displayToastMessage;  
  const selNodeItem=props.nodeDetail;
  const reload= props.reload;

  const {updateNode} = MatrixAPI();


  const [formData, setFormData] = useState(selNodeItem);


  useEffect(() => {    
	console.log(compName+" Use effect[formData] initialising ",formData);     
   
  }, [formData]);

  useEffect(() => {    
	console.log(compName+" Use effect[selNodeItem] initialising ",selNodeItem);     
	setFormData(selNodeItem);
  }, [selNodeItem]);


  const updateNodeWallet = async () => {
    
    if(!formData.node_wallet_address || formData?.node_wallet_address == null || formData.node_wallet_address == ''){      
		displayToastMessage(ERROR_TOAST,"Please enter a Node Wallet address");
		return false;
	}
  
	var check = validateWalletAddress(formData.node_wallet_address)
	if(check != null){
		displayToastMessage(ERROR_TOAST,"Please enter a valid Node Wallet address");
		return false;
	}

	const requestBody = {
		email: userInfo?.email,
		user_email:userInfo?.email,                                                
		node: formData,
		update_type:'WU'
	};
      
    return await sendUpdate( requestBody);      

  };

  const sendUpdate = async (requestBody) => {

	const responsedata = await updateNode( requestBody);
  
	if( responsedata.responseCode === SUCCESS_CODE){          
		console.log(compName+": Request succesful.",responsedata);  
		displayToastMessage(SUCCESS_TOAST,"Success! "+responsedata.responseMessage);
		return true;
	}else{
		console.error("Node update Request failed: " + responsedata.responseMessage);
		displayToastMessage(ERROR_TOAST,"Failed to update the Node "+responsedata.responseMessage);
		return false;
	}

  };


  

  return (
    <>
        {console.log(compName+': Rendering : ',formData)}
        
		<BuildNodeCard selCardItem={formData} 
						displayToastMessage={displayToastMessage}
						updateNodeWallet={updateNodeWallet}
						reload={reload}
						/>
        
    </>
  );
}


function BuildNodeCard(props) {

	const userInfo = useSelector(state => state.userReducer.userSD)    

	const { generateAccountReferral, generateSimpleAccountReferral} = AppUtil();   
	const reload=props.reload;
	const Icon =AllInclusiveIcon;
	const cardItem=props.selCardItem;

	const displayToastMessage=props.displayToastMessage;

	const isActive=(cardItem?.status == 'A')?true:false;	
	const main=0;	
	const bgColor=(isActive)?'background.paper':'border';

	const {createNode,getMyNodes} = MatrixAPI();
	const {shareOnWhatsApp,shareOnTelegram} = MediaUtil();

	const [loading, setLoading] = useState(false);
  
	
	let refURL = (cardItem?.encoded_id)?generateSimpleAccountReferral(cardItem?.encoded_id):'Not available'; 
	
	
	const joinFromPopup = async (tokenName) => {           
        joinNode(tokenName);       
    }

    const joinNode = async (tokenName) => {
        
        setLoading(true);

        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email,
                node_name: 'New node',
				sponsor_node_id:cardItem.node_id,				
                amount: 10,
                token_name: tokenName            
            }
        
            const responsedata = await createNode(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
                //setFormData([...responsedata.respObject[listName]]);
                
                displayToastMessage(SUCCESS_TOAST,"Node created successfully");
                //setDisplayStatus(true);
                console.log(`${compName}: Success on creating Node. `,responsedata.respObject);
				window.location.reload();
            }
            else{

				if(responsedata?.responseCode === FUNCTIONAL_ERROR_CODE){
					displayToastMessage(ERROR_TOAST,`Failed: ${responsedata.responseMessage}`)
				}else{
					displayToastMessage(ERROR_TOAST,"Failed to create a Node")
				}
                
                console.error(`${compName}: Unable create node : `, responsedata);
            }

        }else{
            //setDisplayStatus(false);
            setErrorMessage("User not logged in. Unable to process.");
            console.error(`${compName}: User not logged in. Unable to process. `);
        }
       
        setLoading(false);
       
    }

	const [joinConfirmationModal, setJoinConfirmationModal] = useState(false); 

    const openJCModal = async () => {           
        
        setJoinConfirmationModal(true);
    }

    const closeJCModal = async (response) => {           
        
        setJoinConfirmationModal(false);
        if (response === 'GBUSD' || response === 'USDT'){
            joinFromPopup(response);
			reload();
        }
    }
	const [show, setShow] = useState(false);

const messageTemplate = `
I am happy to invite you on behalf of Goldbucks to join my team.
Please click on the below link to join!

{URL}

`;
	
	  // Function to replace placeholders dynamically
	  const createMessage = (url) => {
		return messageTemplate
		  .replace('{URL}', url)

	  };


	const sendInWhatsApp = (refurl) => {
		const message = createMessage(refurl);
		shareOnWhatsApp(message,userInfo?.nick_name);
	};
	

	const sendInTelegram = (refurl) => {
		const message = createMessage(refurl);
		shareOnTelegram(message,userInfo?.nick_name);
	};
	


	return (
		<>
        <WaitingOverlay loading={loading}>
		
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

				<Stack direction="row" alignItems="center" justifyContent="space-between">

					<Stack direction="column" alignItems="center" justifyContent="space-between">
						<IconButton size="small" title='Node Id' onClick={() => copyToClipboard2(cardItem.node_id)}>
							<Icon fontSize='small' color="secondary"/>	
							<Typography ml={1} textAlign="center" variant="h4">{cardItem.node_id}</Typography>								
						</IconButton>
						{
							show &&
							<Typography textAlign="center" title='Created Date' variant="subtitle2" component="h6">{cardItem.createdDate}</Typography>				
						}
					</Stack>
					
					<Stack direction="row" alignItems="center" justifyContent="space-between">
						
							<NodeName selCardItem={cardItem} displayToastMessage={displayToastMessage} />
							{
							(show)?
							<Button size="small" variant="contained" startIcon={<ExpandLessIcon />} onClick={()=>setShow(!show)}/>
							:
							<Button size="small" variant="contained" startIcon={<ExpandMoreIcon />} onClick={()=>setShow(!show)}/>
							}
						
					</Stack>
					
				</Stack>

				{
				show &&
						<>
							<Stack direction="row" alignItems="center" justifyContent="space-between">

								<Button size={'small'} variant="contained" onClick={(e)=>openJCModal()} startIcon={<PersonAddIcon />}>
									Add new node
								</Button> 

								<Tooltip title="Node Wallet Address">
								<IconButton size="small">
												<AccountBalanceWalletIcon fontSize='small' color="info"/>					
												<Typography textAlign="center" variant="h5" component="h6">
													{maskWalletAddress(cardItem.node_wallet_address)} 				
												</Typography>
								</IconButton> 
								</Tooltip>

							</Stack>

							<Divider variant="middle" />	
							<AutoPilotSection cardItem={cardItem} displayToastMessage={displayToastMessage}/>
							<Divider variant="middle" />	

							{/* Social Media copy refurl */}
							<Stack direction="row" alignItems="center" justifyContent="space-between">


								<Typography textAlign="center" variant="h6" component="h6">
									{`Referral Link:` }
								</Typography>

								<Tooltip title="Copy">
									<IconButton color="primary" onClick={()=>copyToClipboard2(refURL)}>
									<ContentCopyIcon  sx={{ color: 'brown'}}/>
									</IconButton>
								</Tooltip>

								<Tooltip title="Share on WhatsApp">
									<IconButton color="primary" onClick={()=>sendInWhatsApp(refURL)}>
									<WhatsAppIcon sx={{ color: 'green'}}/>
									</IconButton>
								</Tooltip>

								<Tooltip title="Share on Telegram">
									<IconButton color="secondary" onClick={()=>sendInTelegram(refURL)}>
									<TelegramIcon sx={{ color: 'blue'}}/>
									</IconButton>
								</Tooltip>

							</Stack>


							<Divider variant="middle" />	

							<NodeSummary cardItem={cardItem}/>
									
							<Divider variant="middle" />
						
							<NodeSlots nodeDetail={cardItem} reload={reload}/>
						
						</>

				}
			</Stack>


			{/* Confirmation modal */}
			{joinConfirmationModal && <BuyConfirmationPopup closePopup={closeJCModal} 
															message={`Please confirm to join new node !`}
															displayToastMessage={displayToastMessage}
															sponsorNodeid={cardItem?.node_id}
															callBackContent={"1"}

				/>}

		</WaitingOverlay>
		</>
	);
}

function NodeName(props) {

	const userInfo = useSelector(state => state.userReducer.userSD)
	const cardItem=props.selCardItem;
	const [editedName, setEditedName] = useState(cardItem?.name);  
	const [formData, setFormData] = useState(cardItem);
	const saveFormData = ( name, value) => {
	  console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
	  setFormData((prevSelItem) => ({
	  ...prevSelItem,[name]: value,
	  })); 
	};

	const displayToastMessage=props.displayToastMessage;
	const {updateNode} = MatrixAPI();

	const handleFieldChange = (e) => {
		const {name, value } = e.target;    
		setEditedName(value)        
	};

	const [editName, setEditName] = useState(false);   

	const [nickNameError, setNickNameError] = useState('');

	const saveName = async () => {

		if(formData.name===editedName){
			setEditName(false);
			return;
		}

		if(handleNickNameChange()){
			var updateSuccess=updateName();
			if(editName !== updateSuccess){
				setEditName(false);
			}
		}
			
	}

	const handleNickNameChange = () => {
		const value  = editedName; 
	
		// Regular expression to allow only alphabets and positive numbers
		const regex = /^[a-zA-Z0-9]*$/;
	
		// If the value matches the regex and is at least 3 characters long, update the inputValue
		if (regex.test(value)) {
		  if (value.length >= 3 || value.length === 0) {			
			setNickNameError('');  // Clear any previous error message
			return true
		  } else {
			setNickNameError('Nickname must be at least 3 characters long.');
		  }
		} else {
		  setNickNameError('Only alphabets and positive numbers are allowed.');
		}
		return false;
	  };

	const updateName = async () => {
    
		if(!editedName || editedName== null || editedName == ''){	
			displayToastMessage(ERROR_TOAST,"Please enter a valid Node Name ");
			return false;
		}
		formData.name=editedName;
	
		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			node: formData,
			update_type:'GU'
		};
		  
		return await sendUpdate( requestBody);      
	
	  };

	  const sendUpdate = async (requestBody) => {

		const responsedata = await updateNode( requestBody);
	  
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			displayToastMessage(SUCCESS_TOAST,"Success! "+responsedata.responseMessage);
			return true;
		}else{
			console.error("Node update Request failed: " + responsedata.responseMessage);
			displayToastMessage(ERROR_TOAST,"Failed to update the Node "+responsedata.responseMessage);
			return false;
		}
	
	  };



	return (
		<>
			<Stack direction="row" alignItems="center" justifyContent="space-between">
						{
							(editName)?
							(<>

									<TextField  label="Node Name" size='small' onChange={handleFieldChange}
										value={editedName}
										name='name' variant="outlined" fullWidth
										error={!!nickNameError} // Set error state based on validation
										helperText={nickNameError} // Show error message if validation fails
										InputProps={{
											inputProps: {
											autoComplete: 'off',
											maxLength: 15, 
											},
										}}
									/>

									<IconButton alignItems="center" size="small" title='Save Node name' onClick={() => saveName()}>
										<DoneIcon fontSize='small' color="success"/>							
									</IconButton>

									<IconButton alignItems="center" size="small" title='Cancel' onClick={() => setEditName(false)}>
										<ClearIcon fontSize='small' color="warning"/>							
									</IconButton>  
								
							
							</>)
							:
							(<>
							
							
								<IconButton size="small" title='Click to edit Node name' onClick={() => setEditName(true)}>
								<BadgeTwoToneIcon fontSize='small' color="info"/>
								<Typography ml={1} textAlign="center" color='primary' variant="body2">{formData?.name}</Typography>
								</IconButton>  
							
							</>)

						}
			</Stack>
		
		</>
		
	);
}

const getSlotDisplayValue = (code) => {
	const nodeSlot=code.toString();
	const option = matrixTopUpValue_DDOptions.find((item) => item.code === nodeSlot);
	return option ? `Level ${option.displayValue}` : 'No More Updgrades';
};

function AutoPilotSection(props) {

	const userInfo = useSelector(state => state.userReducer.userSD)
	const cardItem=props.cardItem;
	const [newAPTopupLevel, setNewAPTopupLevel] = useState(cardItem?.auto_pilot_topup_level);  
	const [isOn, setIsOn] = useState(cardItem?.auto_pilot == 1);
	const [apTopupLevel, setAPTopupLevel] = useState(cardItem?.auto_pilot_topup_level );
	const [editAutoPilot, setEditAutoPilot] = useState(false);   


	const [formData, setFormData] = useState(cardItem);
	const saveFormData = ( name, value) => {
	  console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
	  setFormData((prevSelItem) => ({
	  ...prevSelItem,[name]: value,
	  })); 
	};

	const displayToastMessage=props.displayToastMessage;
	const {updateAutoPilot} = MatrixAPI();

	 // Filters options based on the selected code
	 const filteredOptions = matrixTopUpValue_DDOptions.filter(option => {
		if (cardItem?.topup_level === '' || cardItem?.topup_level === null) return true;
		return parseInt(option.code, 10) >= parseInt(cardItem?.topup_level, 10);
	  });

	
	const saveAPSetting = async () => {

		var updateSuccess= await updateAPSetting();
		if( updateSuccess){
			setEditAutoPilot(false);
		}

			
	}

	const cancelAPSetting = async () => {

		setNewAPTopupLevel(cardItem?.auto_pilot_topup_level);
		setIsOn(cardItem?.auto_pilot == 1);
		setEditAutoPilot(false);
	}


	const updateAPSetting = async () => {
    
		if(isOn){

			if(!newAPTopupLevel || newAPTopupLevel== null || newAPTopupLevel == ''){	
				displayToastMessage(ERROR_TOAST,"Please enter a valid Top up Level");
				return false;
			}
	
			if(parseInt(newAPTopupLevel) <= parseInt(cardItem?.topup_level)){	
				displayToastMessage(ERROR_TOAST,"Set Auto Pilot Topup level higher than current slot level");
				return false;
			}

			formData.auto_pilot_topup_level=newAPTopupLevel;
	
		}
		

		formData.auto_pilot=(isOn)?1:0;
	
		const requestBody = {
			email: userInfo?.email,
			user_email:userInfo?.email,                                                
			node: formData,
			update_type:'APU'
		};
		  
		return await sendUpdate( requestBody);      
	
	  };

	  const sendUpdate = async (requestBody) => {

		const responsedata = await updateAutoPilot( requestBody);
	  
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			displayToastMessage(SUCCESS_TOAST,"Auto Pilot setting updated! "+responsedata.responseMessage);
			return true;
		}else{
			console.error("Auto Pilot update Request failed: " + responsedata.responseMessage);
			displayToastMessage(ERROR_TOAST,"Failed to update the Auto Pilot Setting "+responsedata.responseMessage);
			return false;
		}
	
	  };

	  useEffect(() => {    
		console.log(compName+" Use effect[isOn] initialising ",isOn);     
	   
	  }, [isOn]);


	return (
		<>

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

				<Typography textAlign="center" variant="h5" component="h6">
					{`Current Slot ${getSlotDisplayValue(Number(cardItem?.topup_level))}`} 
				</Typography>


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
									
										<FormControl sx={{ minWidth: 140 }} variant="outlined" size="small">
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
										</FormControl>
									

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
									{`Auto Pilot Slot ${getSlotDisplayValue(Number(cardItem?.auto_pilot_topup_level))}`} 
								</Typography>
							
							</>)

				}





			</Stack>
		
		</>
		
	);
}

function NodeSummary(props) {
	
	const userInfo = useSelector(state => state.userReducer.userSD)
	const cardItem=props.cardItem;
	const {getNodeSummary} = MatrixAPI();

	const main=0;	
	const bgColor='background.paper';

	const [show, setShow] = useState(false);
	const [loading, setLoading] = useState(false);  
	const [displayStatus, setDisplayStatus] = useState(false);   
	const [formData, setFormData] = useState({});
	const [nodeEarnings, setNodeEarnings] = useState();
	const [nodeMissedEarnings, setNodeMissedEarnings] = useState();

    const fetchData = async () => {

        //clearMessage();

        setLoading(true);

            var requestBody ={ 
                email:userInfo?.email,
				node_id:cardItem.id,
				gb_node_id:cardItem.node_id,            
            }
        
            const responsedata = await getNodeSummary(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
                const nodeSummary=responsedata.respObject.node_summary
                setFormData(nodeSummary);                
				
				const nodeEarning=responsedata.respObject.node_earnings
                setNodeEarnings(nodeEarning);       
				
				const nodeMissedEarning=responsedata.respObject.node_missed_earnings
                setNodeMissedEarnings(nodeMissedEarning);   

				setDisplayStatus(true);
                console.log(`${compName}: Success on Nodes Summary fetch. `);
            }
            else{
                setDisplayStatus(false);                   
                console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
            }

       
        setLoading(false);

    }
    
    const reload = async () => {
        //clearMessage(); 
        fetchData();         
    };

    useEffect(() => {
        console.log(`${compName}:NodeSummary UseEffect[] initialising ...`);
        fetchData();   

    }, []);

	return (
		<>
			<Stack direction="row" alignItems="center" justifyContent="space-between">

				<IconButton size="small" title='Completed Slot'>
							<BeenhereIcon fontSize='small' color="info"/>					
							<Typography ml={1} textAlign="center" color='primary' variant="body2">
								{ `Node Summary`}
							</Typography>
				</IconButton> 

				{
					(show)?
					<>

						<IconButton size="small" title='Refresh Balance' onClick={() => reload()}>
							<RefreshIcon fontSize='small' color="info"/>					
						</IconButton> 
						<Button size="small" variant="contained" startIcon={<RemoveIcon />} onClick={()=>setShow(!show)}/>
					</>
					
					:
					<>
						<Button size={'small'} variant="contained" startIcon={<SentimentVerySatisfiedIcon />}>
							{`Earnings: ${nodeEarnings?.total_earnings}`}
						</Button>
						<Button size="small" variant="contained" startIcon={<AddIcon />} onClick={()=>setShow(!show)}/>
					</>
					
				} 
			</Stack>

			{
				show &&
				<Stack>
					<Stack direction="row" alignItems="center" justifyContent="space-between" marginBottom={2}>

					<Button size={'small'} variant="contained" startIcon={<SentimentVerySatisfiedIcon />}>
						{`Earnings: ${nodeEarnings?.total_earnings}`}
					</Button>
					<Button size={'small'} variant="contained" startIcon={<SentimentVeryDissatisfiedIcon />}>
						{`Earnings missed: ${nodeMissedEarnings?.total_earnings}`}
					</Button> 
 

					</Stack>

					<Grid container spacing={5} direction="row" alignItems="stretch" alignContent="stretch" >

						<Grid item xs={12} sm={6} md={6}>
							<Stack  component={Card}	height="100%" p={3} direction="column" spacing={2} bgcolor={bgColor}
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

								<Feature title={"Upgrade level: "}  value={matrixTopUpLevel_DDOptions2.find(option => option.code === cardItem?.topup_level)?.displayValue}
								icon={<EscalatorIcon  color="secondary"/>}
								/>
								
								<Feature title={"Direct Referral: "}  value={formData?.direct_ref_count} icon={<AccountTreeIcon  color="secondary"/>}/>
								<Feature title={"Matrix First Level: "}  value={cardItem.direct_matrix} icon={<AccountTreeIcon  color="secondary"/>}/>
								<Feature title={"Team Count: "}  value={formData?.team_count} icon={<AccountTreeIcon  color="secondary"/>}/>
								
								
								{/* <Feature title={"Sponsor id: "}  value={cardItem.sponsor_node_id} icon={<HandshakeIcon  color="success"/>} />
								<Feature title={"Parent Node Id: "}  value={cardItem.parent_node_id} icon={<SupervisedUserCircleIcon  color="success"/>}/>
								<Feature title={"Node Id: "}  value={cardItem.id} icon={<SupervisedUserCircleIcon  color="success"/>}/> */}
								
							</Stack>
						</Grid>

					</Grid>	    
				</Stack>

			}

								
		</>
	);
}

function Feature({ title,value, icon, addSX, ...props }) {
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

      {/* {icon} */}
      {/* {
        (icon)?{icon}:<CheckCircleOutlineIcon color="success" />
      } */}
			
			<Typography variant="subtitle1">
				{title}
			</Typography>
      		<Typography variant="h5" >
				{value}
			</Typography>
		</Stack>
	);
}



export default NodeCard;
