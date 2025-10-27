import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { matrixTopUpLevel_DDOptions, matrixTopUpValue_DDOptions } from '@appcomponents/signalsroom/matrix/matrixconfig';

import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import BeenhereIcon from '@mui/icons-material/Beenhere';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';

import MatrixAPI from '@appcomponents/api/matrixapi';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import { FUNCTIONAL_ERROR_CODE, SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';
import { Card, Grid, IconButton, LinearProgress, Typography } from '@mui/material';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import ConfirmationPopup from '@/appcomponents/elements/confirmationpopup';

import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import BuyConfirmationPopup from './buyconfirmationpopup';
import BlinkingElement from '@/utils/elements/BlinkingElement';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';


const compName='NodeSlots';
const NodeSlots = (props) => {


  const selNodeItem=props.nodeDetail;
	const reload=props.reload;

  const approvedAcc= true; 
  var cardDisplaystyle='text-bg-secondary';
  var activatBtnDisplay='Activate Node'
  if(selNodeItem?.status==='A' && approvedAcc){
    cardDisplaystyle='';
    activatBtnDisplay='Top Up'
  }

  const [toggleMessage, setToggleMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [variant, setVariant] = useState('');

 
  const displayToastMessage = (variant, message) => {

	if(variant == null){
		setToastMessage('');
		setVariant(null);
	}else{
		setVariant(variant);
		setToastMessage(message);
	}
    setToggleMessage(!toggleMessage);

  };

  const [formData, setFormData] = useState(selNodeItem);
  const saveFormData = ( name, value) => {
    console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };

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
        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
		<BuildSlots selCardItem={formData} 
						displayToastMessage={displayToastMessage}
						reload={reload}
						
						/>
        
    </>
  );
}


function BuildSlots(props) {

	const userInfo = useSelector(state => state.userReducer.userSD)
	const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);
	const TOKEN_NAME=matrixPlanInfo?.PLANCCY;

	const cardItem=props.selCardItem;
	const reload=props.reload;
	const displayToastMessage=props.displayToastMessage;


	
	const {topUpNode} = MatrixAPI();
	const [loading, setLoading] = useState(false);

	const buyFutureSlot = async (e) => {
		e.preventDefault();   
		displayToastMessage(SUCCESS_TOAST,"Purchase the previous slot before you want to buy the higher slots");
	}

  	const buySlot = async (topupLevel,joinCCY) => {
		
		setLoading(true);

		if(userInfo?.email !=null){

			var requestBody ={ 
				email:userInfo?.email,
				node: cardItem,
				topup_level: topupLevel,
				token_name: joinCCY            
			}
		
			const responsedata = await topUpNode(requestBody);
			if( responsedata?.responseCode === SUCCESS_CODE){

				console.log(`${compName}: Success on Gold Slot purcahse . `,responsedata.respObject);
				reload();
				displayToastMessage(SUCCESS_TOAST,"Gold Slot purchase successful");
			}
			else{

				if(responsedata?.responseCode === FUNCTIONAL_ERROR_CODE){
					displayToastMessage(ERROR_TOAST,`Failed: ${responsedata.responseMessage}`)
				}else{
					displayToastMessage(ERROR_TOAST,"Failed to process the Gold Slot Purchase")
				}

				console.error(`${compName}: Unable to purchase Gold Slot.` + responsedata.responseMessage);
			}

		}else{
			//setDisplayStatus(false);
			setErrorMessage("User not logged in. Unable to perform request.");
			console.error(`${compName}: User not logged in. Unable to perform request. `);
		}

		setLoading(false);

	}

    const [joinConfirmationModal, setJoinConfirmationModal] = useState(false); 
	const [nextSlotBuy, setNextSlotBuy] = useState(); 

    const openJCModal = async (e,topupLevel) => {   
		e.preventDefault();         
		const option = matrixTopUpValue_DDOptions.find((item) => item.code === topupLevel.toString());
		let validOption=option ? true : false;
		if(validOption){
			setNextSlotBuy(topupLevel);
			setJoinConfirmationModal(true);
		}
        
    }


	const closeJCModal = async (response,topupLevel) => {           
        
        setJoinConfirmationModal(false);
        if (response === 'GBUSD' || response === 'USDT'){
            buySlot(topupLevel,response)
        }
    }

	const getSlotDisplayValue = (code) => {
		const nodeSlot=code.toString();
		const option = matrixTopUpValue_DDOptions.find((item) => item.code === nodeSlot);
		return option ? `Upgrade to ${option.displayValue}` : 'No More Updgrades';
	};

	const [show, setShow] = useState(false);

	const bgColor='background.paper';
	const main=0;
	return (

			<>
						
			{loading &&  <LinearProgress color={'primary'} />}
			<WaitingOverlay loading={loading}>
			<Stack direction="row" alignItems="center" justifyContent="space-between">

			<IconButton size="small" title='Completed Slot'>
						<BeenhereIcon fontSize='small' color="info"/>					
						<Typography ml={1} textAlign="center" color='primary' variant="body2">
							{ `Gold Slots`}
						</Typography>
			</IconButton> 

			<Button size={'small'} variant="contained" onClick={(e) => openJCModal(e, Number(cardItem?.topup_level)+1)} startIcon={<BeenhereIcon />}>
									{getSlotDisplayValue(Number(cardItem?.topup_level)+1)}
			</Button> 


			{/* <Button size="small" variant="contained" startIcon={<ArrowDropDownIcon />} onClick={()=>setShow(!show)}>
				{(show)?`Mimimize`:`Expand`}
		   	</Button>    */}
			{
				(show)?
				<Button size="small" variant="contained" startIcon={<RemoveIcon />} onClick={()=>setShow(!show)}/>
				:
				<Button size="small" variant="contained" startIcon={<AddIcon />} onClick={()=>setShow(!show)}/>
			} 
			</Stack>

			{
				show &&

					<Grid container spacing={2} alignItems="stretch" alignContent="stretch" mb={5} mt={1}>

							{matrixTopUpValue_DDOptions
							.filter(option => option.code !== null && option.code !== '0')
							.map(option => (

								<Grid item xs={4} sm={6} md={3} key={option.code}>


												
									{
										(Number(option.code) <= Number(cardItem?.topup_level))?
										(
											<>
												<Stack  height="100%" p={2} 
														direction="column" 
														spacing={2} 
														
												>
													<IconButton size="small" title='Node Wallet Address'>
																	<BeenhereIcon fontSize='small' color='primary.main'/>					
																	<Typography textAlign="center" variant="h6" component="h6">
																	{`${option.displayValue}`}			
																	</Typography>
													</IconButton> 

{/* 																					
													<Typography ml={1} textAlign="center" color='primary' variant="body2">
													{`${option.displayValue}`}
													</Typography> */}

													

												</Stack>
											
											</>
										)
										:
										(
											<>
											<Stack  component={Card}	p={1} 
														direction="column" spacing={2} bgcolor={bgColor}
												sx={{
													overflow: 'visible',
													transition: 'all 0.5s',
													position: 'relative',
													border: main ? 2 : 0,
													borderColor: main ? 'primary.main' : 'border',
													'&:hover': {
														transform: 'translateY(-10px)',
													}

												}}
											>
												{
													(Number(option.code) == Number(cardItem?.topup_level)+1)?
													(
														<>
															<BlinkingElement>
															<IconButton size="small" title='Buy Slot' onClick={(e) => openJCModal(e, option.code)}>
																	<CardGiftcardIcon fontSize='small' />					
																	{/* <Typography ml={1} textAlign="center"  variant="body2">
																	{`Buy Slot ${option.displayValue}`}
																	</Typography> */}
																	
			
																	<Typography ml={1} textAlign="center"  variant="body2" color={'green'}>
																	{`${option.displayValue}`}
																	</Typography>

															</IconButton> 

															</BlinkingElement>


														</>
													)
													:
													(
														<>

																<>

																<IconButton size="small" title='future Slot' >
																		<CardGiftcardIcon fontSize='small' />					
																	

																		<Typography ml={1} textAlign="center"  variant="body2">
																		{`${option.displayValue}`}
																		</Typography>

																</IconButton> 

																</>
														
														</>
													)


												}


												</Stack>
											
											</>
										)

									}
					


								</Grid>

							))}

					</Grid>

			
			}

			</WaitingOverlay>	
			{/* </Stack> */}

			        {/* Confirmation modal */}
					{joinConfirmationModal && <BuyConfirmationPopup closePopup={closeJCModal} 
																	message={`Please confirm to buy new slot !`}
																	callBackContent={nextSlotBuy}
																	displayToastMessage={displayToastMessage}
																	desc={`You are about to upgrade to slot ${nextSlotBuy}`}
																	/>}


			</>


	);
}



export default NodeSlots;
