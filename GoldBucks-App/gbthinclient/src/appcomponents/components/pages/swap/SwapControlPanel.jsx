import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'


import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';

import PageHeaderSection from '@/appcomponents/components/pages/pageheadersection';



import {SUCCESS_CODE} from '@appcomponents/utils/errorcodes.jsx';
import MatrixAPI from '@appcomponents/api/matrixapi.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';



import WalletConnectOverlay from '@/utils/elements/WalletConnectOverlay';
import SwapSection from './SwapSection';

const compName='SwapControlPanel';
function SwapControlPanel() {

	
	const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
	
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
  
	const clearMessage = () => {
	  setToastMessage('');
	  setVariant('');
	};
  
	const displayToastMessage = (variant, message) => {

	if(variant ==null){
		setVariant(variant);
		setToastMessage(message);
	}else{
		setVariant(null);
		setToastMessage(null);
	}	  
	  setToggleMessage(!toggleMessage);
	};


	// const fetchData = async () => {

	// 	if(userInfo?.email !=null){
	
	// 		// Fetch the node details
	// 		if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
	// 			//displayToastMessage(ERROR_TOAST,'Please connect your wallet to access the Node details.');
	// 			console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
	// 			return;
	// 		}
			
	// 		// const responsedata = await getNodeSummary({ 
	// 		// 									email:userInfo?.email,
	// 		// 									wallet_address:walletInfo?.walletAddress,                                                      
	// 		// 								  });
	
	
	// 		// if( responsedata.responseCode === SUCCESS_CODE){
				
	// 		//    setFormData( responsedata.respObject.node_summary_list);   
	
	// 		//    console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);
	// 		// }
	// 		// else{
	// 		//    console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
	
	// 		//    displayToastMessage(ERROR_TOAST,responsedata.responseMessage);
	
	// 		// }	
			
	
	// 	}else{
			
	// 		displayToastMessage(ERROR_TOAST,"Unable to fetch details.");
	// 		console.error(`${compName}: Unable to fetch details. `);
	// 	}
	   
	
	// }


	// useEffect(() => {    
	// 	console.log(compName+"Use effect[walletInfo] initialising");   
	// 	//fetchData();   
	// }, [walletInfo]);


	return (
		<>
		    {console.log(compName+': Rendering : ',formData)}
        	<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

			<PageHeaderSection PageName={'Decentralized Swap Pannel'}/>
			<WalletConnectOverlay loading={walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null}>
			<Stack spacing={3}>
				<SwapSection/>
			</Stack>
			</WalletConnectOverlay>
		</>
	);
}

export default SwapControlPanel;
