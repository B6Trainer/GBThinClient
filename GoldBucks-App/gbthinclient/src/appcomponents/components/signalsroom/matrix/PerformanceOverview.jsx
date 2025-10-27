import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'


import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';

import WelcomeSection from '@/pages/dashboardsPages/dashboard1/welcomeSection';


import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import BuySellSection from '@/appcomponents/components/pages/BuySellSection';
import WalletConnectOverlay from '@/utils/elements/WalletConnectOverlay';

const compName='PerformanceOverview';
function PerformanceOverview() {

	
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


	   
	
	}


	useEffect(() => {    
		console.log(compName+"Use effect[walletInfo] initialising");   
		fetchData();   
	}, [walletInfo]);


	return (
		<>
		    {console.log(compName+': Rendering : ',formData)}
        	<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

			<WelcomeSection pagename={'Performance Overview'}/>
			{/* <WalletConnectOverlay loading={walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null}> */}
				<Stack spacing={3}>

					<BuySellSection displayToastMessage={displayToastMessage}/>
					
					

				</Stack>
			{/* </WalletConnectOverlay> */}
		</>
	);
}

export default PerformanceOverview;
