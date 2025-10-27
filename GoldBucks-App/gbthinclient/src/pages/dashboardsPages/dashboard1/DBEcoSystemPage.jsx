import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'


import Stack from '@mui/material/Stack';
import WelcomeSection from './welcomeSection';
import DBEcoSystemSection from './communitysection';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import WalletConnectOverlay from '@/utils/elements/WalletConnectOverlay';

const compName='DBEcoSystemPage';
function DBEcoSystemPage() {
	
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

			<WelcomeSection pagename={'Eco System Overview'}/>
			{/* <WalletConnectOverlay loading={walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null}> */}
				<Stack spacing={3}>

					<DBEcoSystemSection displayToastMessage={displayToastMessage}/>

				</Stack>
			{/* </WalletConnectOverlay> */}
		</>
	);
}

export default DBEcoSystemPage;
