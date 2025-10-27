import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { validateWalletAddress } from '@appcomponents/web3/web3util';


import PersonAddIcon from '@mui/icons-material/PersonAdd';

import { IconButton, Tooltip } from '@mui/material';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';

import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import AppUtil from '@/utils/helpers/apputils';
import MatrixAPI from '@appcomponents/api/matrixapi';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import { FUNCTIONAL_ERROR_CODE, SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';

import MediaUtil from '@/utils/helpers/mediautils';
import BuyConfirmationPopup from '../matrix/buyconfirmationpopup';

const compName='EventCard';
const EventCard = (props) => {

  const userInfo = useSelector(state => state.userReducer.userSD)
  const displayToastMessage = props.displayToastMessage;  
  const selEventItem=props.cardData;
  const reload= props.reload;

  const {updateNode} = MatrixAPI();

  const [formData, setFormData] = useState(selEventItem);

  useEffect(() => {    
	console.log(compName+" Use effect[formData] initialising ",formData);     
   
  }, [formData]);

  useEffect(() => {    
	console.log(compName+" Use effect[selEventItem] initialising ",selEventItem);     
	setFormData(selEventItem);
  }, [selEventItem]);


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
        
		<BuildCard selCardItem={formData} 
						displayToastMessage={displayToastMessage}
						updateNodeWallet={updateNodeWallet}
						reload={reload}
						/>
        
    </>
  );
}


function BuildCard(props) {

	const userInfo = useSelector(state => state.userReducer.userSD)    

	const { generateSimpleAccountReferral} = AppUtil();   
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
						<IconButton size="small" title='Event Name'>
							<Icon fontSize='small' color="secondary"/>	
							<Typography ml={1} textAlign="center" variant="h3">{cardItem.event_name}</Typography>								
						</IconButton>
						{
							show &&
							<Typography textAlign="center" title='Created Date' variant="subtitle2" component="h6">{cardItem.createdDate}</Typography>				
						}
					</Stack>
					
					{/* <Stack direction="row" alignItems="center" justifyContent="space-between">
						
							<NodeName selCardItem={cardItem} displayToastMessage={displayToastMessage} />
							{
							(show)?
							<Button size="small" variant="contained" startIcon={<ExpandLessIcon />} onClick={()=>setShow(!show)}/>
							:
							<Button size="small" variant="contained" startIcon={<ExpandMoreIcon />} onClick={()=>setShow(!show)}/>
							}
						
					</Stack> */}
					
				</Stack>

						<>
							<Stack direction="row" alignItems="center" justifyContent="space-between">


								<Tooltip title="Event Name">
								<IconButton size="small">
												<AccountBalanceWalletIcon fontSize='small' color="info"/>					
												<Typography textAlign="center" variant="h5" component="h6">
													{cardItem.event_name} 				
												</Typography>
								</IconButton> 
								</Tooltip>

							</Stack>


							<Divider variant="middle" />	

							<Button size={'small'} variant="contained" onClick={(e)=>openJCModal()} startIcon={<PersonAddIcon />}>
									Buy Tickets
							</Button> 
						
						</>

				
			</Stack>


			{/* Confirmation modal */}
			{joinConfirmationModal && <BuyConfirmationPopup closePopup={closeJCModal} 
															message={`Please confirm to Buy ticket !`}
															displayToastMessage={displayToastMessage}
															sponsorNodeid={cardItem?.node_id}
															callBackContent={"1"}

				/>}

		</WaitingOverlay>
		</>
	);
}




export default EventCard;
