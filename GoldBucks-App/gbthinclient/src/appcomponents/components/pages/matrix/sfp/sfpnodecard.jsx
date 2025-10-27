import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { maskWalletAddress } from '@appcomponents/web3/web3util';

import { copyToClipboard2 } from '@appcomponents/utils/util';


import { IconButton, TextField, Tooltip } from '@mui/material';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import BadgeTwoToneIcon from '@mui/icons-material/BadgeTwoTone';
import BeenhereIcon from '@mui/icons-material/Beenhere';
import ClearIcon from '@mui/icons-material/Clear';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DoneIcon from '@mui/icons-material/Done';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TelegramIcon from '@mui/icons-material/Telegram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

import MatrixFPAPI from '@/appcomponents/components/api/matrixafpapi';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import { FUNCTIONAL_ERROR_CODE, SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';
import ActivateConfirmationPopup from './activateconfirmationpopup';

const compName='SFPNodeCard';
const SFPNodeCard = (props) => {

  const userInfo = useSelector(state => state.userReducer.userSD)
  const displayToastMessage = props.displayToastMessage;  
  const selNodeItem=props.nodeDetail;
  const reload= props.reload;

  const [formData, setFormData] = useState(selNodeItem);


  useEffect(() => {    
	console.log(compName+" Use effect[formData] initialising ",formData);     
   
  }, [formData]);

  useEffect(() => {    
	console.log(compName+" Use effect[selNodeItem] initialising ",selNodeItem);     
	setFormData(selNodeItem);
  }, [selNodeItem]);

 

  return (
    <>
        {console.log(compName+': Rendering : ',formData)}
        
		<BuildNodeCard selCardItem={formData} 
						displayToastMessage={displayToastMessage}						
						reload={reload}
						/>
        
    </>
  );
}


function BuildNodeCard(props) {
	const userInfo = useSelector(state => state.userReducer.userSD)
	const reload=props.reload;
	const Icon =AllInclusiveIcon;
	const cardItem=props.selCardItem;

	const displayToastMessage=props.displayToastMessage;

	const isLive=(cardItem?.validity == 'L')?true:false;	

	const isActive=(cardItem?.status == 'A')?true:false;	
	const main=0;	
	const bgColor=(isActive)?'background.paper':'border';

	const [loading, setLoading] = useState(false);
  
	const [show, setShow] = useState(true);

	const {activateFranchisee} = MatrixFPAPI();

	const activateFPNode = async (joinCCY) => {
		
		setLoading(true);

		if(userInfo?.email !=null){

			var requestBody ={ 
				email:userInfo?.email,
				fp_node: cardItem,				
				token_name: joinCCY            
			}
		
			const responsedata = await activateFranchisee(requestBody);
			if( responsedata?.responseCode === SUCCESS_CODE){

				console.log(`${compName}: Franchise activated Successfully . `,responsedata.respObject);
				reload();
				displayToastMessage(SUCCESS_TOAST,"Franchise activated successfully");
			}
			else{

				if(responsedata?.responseCode === FUNCTIONAL_ERROR_CODE){
					displayToastMessage(ERROR_TOAST,`Failed: ${responsedata.responseMessage}`)
				}else{
					displayToastMessage(ERROR_TOAST,"Failed to activate franchisee node")
				}

				console.error(`${compName}: Failed to activate franchisee node.` + responsedata.responseMessage);
			}

		}else{
			//setDisplayStatus(false);
			setErrorMessage("User not logged in. Unable to perform request.");
			console.error(`${compName}: User not logged in. Unable to perform request. `);
		}

		setLoading(false);

	}

	const [joinConfirmationModal, setJoinConfirmationModal] = useState(false); 

    const openJCModal = async (e) => {   
		e.preventDefault();         			
		setJoinConfirmationModal(true);
		
    }

	const closeJCModal = async (response) => {           
        
        setJoinConfirmationModal(false);
        if (response === 'GBUSD' || response === 'USDT'){
            activateFPNode(response)
        }
    }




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
							<Typography ml={1} textAlign="center" variant="h3">{cardItem.node_id}</Typography>								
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
							<Tooltip title="Node Wallet Address">
								<IconButton size="small" onClick={() => copyToClipboard2(cardItem.node_wallet_address)}>
												<AccountBalanceWalletIcon fontSize='small' color="info"/>					
												<Typography textAlign="center" variant="h5" component="h6">
													{maskWalletAddress(cardItem.node_wallet_address)} 				
												</Typography>
								</IconButton> 
								</Tooltip>

								{
									(!isLive)&&
									<Button size={'small'} variant="contained" onClick={(e) => openJCModal(e, Number(cardItem?.topup_level)+1)} 
										startIcon={<BeenhereIcon />}>
										{`Activate Franchisee`}
									</Button> 
								}

							</Stack>

							<Divider variant="middle" />	


						
						</>

				}
			</Stack>

		</WaitingOverlay>

					        {/* Confirmation modal */}
							{joinConfirmationModal && <ActivateConfirmationPopup closePopup={closeJCModal} 
																	message={`Please confirm to Activate Franchisee !`}																	
																	displayToastMessage={displayToastMessage}
																	amount={cardItem?.amount}
																	/>}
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
	const {updateNode} = MatrixFPAPI();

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
			fp_node: formData,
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

	
const messageTemplate = `Hello there!
I am happy to invite you on behalf of Goldbucks to join my team.
Please click on the below url to join!

{URL}

Best Regards,
{Name}

Follow us
{Website}
{TelegramLink}
{YouTubeLink}
{FaceBookLink}
{InstagramLink}
{TwitterLink}
`;


function SocialReferralCopy(props) {

	const urlName=props.urlName;
	const refURL=props.refURL;
	const userInfo = useSelector(state => state.userReducer.userSD)    

	const telegramLink = "https://t.me/goldbucksgroup";
	const youtubeLink = "https://www.youtube.com/watch?v=VKKlgOQ0tRI";
	const Website = "www.mygoldbucks.com";
	const FaceBookLink = "https://www.facebook.com/goldbuckspage/";
	const InstagramLink = "https://www.instagram.com/mygoldbucks/";
	const TwitterLink = "https://x.com/MyGoldBucks";

	  // Function to replace placeholders dynamically
	  const createMessage = (url) => {
		return messageTemplate
		  .replace('{URL}', url)
		  .replace('{Name}', userInfo?.nick_name)
		  .replace('{Website}', Website)
		  .replace('{TelegramLink}', telegramLink)
		  .replace('{YouTubeLink}', youtubeLink)
		  .replace('{InstagramLink}', InstagramLink)
		  .replace('{FaceBookLink}', FaceBookLink)
		  .replace('{TwitterLink}', TwitterLink);
	  };

	  const createEncodeMessage = (url, name) => {
		const message = createMessage(url, name);
		return encodeURIComponent(message);
	  };



	const shareOnWhatsApp = (refurl) => {
		const encodedMessage = createEncodeMessage(refurl);
		const url = `https://wa.me/?text=${encodedMessage}`;
		window.open(url, '_blank');
	};

	const shareOnTelegram = (refurl) => {
		const encodedMessage = createEncodeMessage(refurl);
		const tgAppUrl = `tg://msg_url?url=${encodedMessage}`;
		const webUrl = `https://t.me/share/url?url=${encodedMessage}`;
		let appOpened = false;
	
		// Attempt to open Telegram app
		window.location.href = tgAppUrl;
	
		// Check if the app was opened
		const checkAppOpen = () => {
			if (!appOpened) {
				// Open the fallback if app didn't open
				window.open(webUrl, '_blank');
			}
		};
	
		// If the user is taken to the Telegram app, this delay should be enough to prevent fallback
		setTimeout(checkAppOpen, 500);
	
		// Mark appOpened as true if user navigates away
		window.addEventListener('blur', () => {
			appOpened = true;
		});
	};
	

	return (
	
		<>
			<Stack direction="row" alignItems="center" justifyContent="space-between">

				<Typography textAlign="center" variant="h6" component="h6">
					{`${urlName}: ` }
				</Typography>

				<Tooltip title="Copy">
					<IconButton color="primary" onClick={()=>copyToClipboard2(refURL)}>
					<ContentCopyIcon />
					</IconButton>
				</Tooltip>

				<Tooltip title="Share on WhatsApp">
					<IconButton color="primary" onClick={()=>shareOnWhatsApp(refURL)}>
					<WhatsAppIcon />
					</IconButton>
				</Tooltip>

				<Tooltip title="Share on Telegram">
					<IconButton color="secondary" onClick={()=>shareOnTelegram(refURL)}>
					<TelegramIcon />
					</IconButton>
				</Tooltip>

			</Stack>
		
		</>
	);
}


export default SFPNodeCard;
