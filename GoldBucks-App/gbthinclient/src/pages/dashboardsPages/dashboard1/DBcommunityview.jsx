import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'

import Stack from '@mui/material/Stack';
import NodeSummarySection from './nodesummarysection';

import {SUCCESS_CODE} from '@appcomponents/utils/errorcodes.jsx';
import MatrixAPI from '@appcomponents/api/matrixapi.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import WelcomeSection from './welcomeSection';
import { Alert, Grid, LinearProgress, Rating, Typography } from '@mui/material';
import { maskWalletAddress } from '@/appcomponents/components/web3/web3util';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import AppUtil from '@/utils/helpers/apputils';
import { IconButton } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { copyToClipboard2 } from '@/appcomponents/components/utils/util';
import Rewards from './rewards';
import WalletConnectOverlay from '@/utils/elements/WalletConnectOverlay';


const compName='DBCommunityView';
function DBCommunityView() {

	const userInfo = useSelector(state => state.userReducer.userSD);	
	const walletInfo = useSelector(state => state.userReducer.walletInfoSD);

	const {getWANodeSummary: getNodeSummary} = MatrixAPI();

	const [formData, setFormData] = useState({ });
	const saveFormData = ( name, value) => {
	  console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
	  setFormData((prevSelItem) => ({
	  ...prevSelItem,[name]: value,
	  })); 
	};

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


	const fetchData = async () => {

		if(userInfo?.email !=null){
	
			// Fetch the node details
			if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
				displayToastMessage(ERROR_TOAST,'Please connect your wallet.');
				console.warn(`${compName}: Unable to fetch details as User wallet address is empty: ` , walletInfo?.walletAddress);
				return;
			}
			
			const responsedata = await getNodeSummary({ 
												email:userInfo?.email,
												wallet_address:walletInfo?.walletAddress,                                                      
											  });
	
	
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


	useEffect(() => {    
		console.log(compName+"Use effect[walletInfo] initialising");   
		fetchData();   
	}, [walletInfo]);


	return (
		<>
		    {console.log(compName+': Rendering : ',formData)}
        	<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

			<WelcomeSection pagename={'Community Overview'}/>
			<WalletConnectOverlay loading={walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null}>
			

              <>       
			  	
				<Typography variant="h5" fontSize={20} color={'warning.light'}>
					Wallet Address: { maskWalletAddress(walletInfo?.walletAddress)} 
				</Typography>

		
             	

             	<Stack spacing={3}>					
					{
						(formData && formData?.length >0) ?
						(
						<>
							<Accordion defaultExpanded>	
							{
								formData.map((listItem,index) => (
									<>
										<Accordion disabled={listItem.node.status != 'A'}>
											<AccordionSummary expandIcon={<ExpandMoreIcon />} 
																aria-controls={index} id={index}>
													<NodeHeader  nodeSummary={listItem}/>
											</AccordionSummary>
											<AccordionDetails>
												<Stack direction="row" spacing={2} p={1} justifyContent="center" >
													<NodeSummarySection key={index} nodeSummary={listItem}/>
													{/* <Rewards/> */}
													
												 </Stack>
											</AccordionDetails>
										</Accordion>					
									</>
								))   
							}
							</Accordion> 
						</>   
						)
						:
						(
							<>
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
												borderRight: 'var(--Grid-borderWidth) solid',
												borderBottom: 'var(--Grid-borderWidth) solid',
												borderColor: 'border',
											},
										}}								
								>

									<Alert severity="info">	{/* ["error","info","success","warning"]*/}
										There are no nodes available to this wallet address !
									</Alert>  

								</Grid>
							
							</>
						)
                                                                          
					}
				</Stack>

              </>

			</WalletConnectOverlay>

		</>
	);
}

function NodeHeader( props ) {
	
	const { generateNodeReferral} = AppUtil();    
	//const color='Green';
	const nodeSummary=props?.nodeSummary;
	const node=nodeSummary?.node;	
	const isActive=(node?.status == 'A')?true:false;
	const refURL = generateNodeReferral(node?.id); 
	
	const bgColor=(isActive)?'background.paper':'background.paper';
	const color=(isActive)?'Green':'Green';

	return (
		<Stack p={1} direction="row" spacing={3} alignItems="center" bgcolor={bgColor}>
				<AllInclusiveIcon sx={{fontSize: 25,color,}}/>			
				<Typography color={color} variant="h6" >
					{`Node : ${node?.name} - ${node?.id}`}
				</Typography>		
				{
					(isActive)?
					(
						<>
							<IconButton spacing={2} size="small" title='Copy Referral Link' 
										onClick={() => copyToClipboard2(refURL)}>								
								<Typography textAlign="center" variant="subtitle2" component="h6">
									Referral Link -   				
								</Typography>
								<ContentCopyIcon fontSize='small' color="info"/>			
							</IconButton>  
						</>
					)
					:
					(
						<>
							<Typography textAlign="center" variant="subtitle2" component="h6">
										Node is Pending Activation   				
							</Typography>
						</>
					)
				}		
			
		</Stack>
	);
}






export default DBCommunityView;
