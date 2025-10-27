import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'


import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';

import PageHeaderSection from '@/appcomponents/components/pages/pageheadersection';


import WalletSection from './WalletSection';

import {SUCCESS_CODE} from '@appcomponents/utils/errorcodes.jsx';
import MatrixAPI from '@appcomponents/api/matrixapi.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import AppconfigContract from './appconfigcontract';
import CommunityContractSection from './CommunityContractSection';
import IMUSDManagerSection from './IMUSD/IMUSDManagerSection';
import WalletConnectOverlay from '@/utils/elements/WalletConnectOverlay';

const compName='Web3ControlPanel';
function Web3ControlPanel() {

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


	const fetchData = async () => {

		if(userInfo?.email !=null){
	
			// Fetch the node details
			if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
				displayToastMessage(ERROR_TOAST,'Please connect your wallet to access the Node details.');
				console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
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
			
			displayToastMessage(ERROR_TOAST,"Unable to fetch Node details.");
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

			<PageHeaderSection PageName={'Web3 Control Pannel'}/>
			<WalletConnectOverlay loading={walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null}>
			<Stack spacing={3}>
				<WalletSection/>
				<CommunityContractSection/>

				{
					(formData && formData?.length >0) &&
					<>
						{
							formData.map((listItem,index) => (
								<>					
										{/* <StatsSection key={index} nodeSummary={listItem}/> */}
								</>
							))   
						}
					</>
                                                                               

				}


			</Stack>
			</WalletConnectOverlay>
		</>
	);
}

export default Web3ControlPanel;
