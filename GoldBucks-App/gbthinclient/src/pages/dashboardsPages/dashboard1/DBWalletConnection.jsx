import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'


import Stack from '@mui/material/Stack';
import WelcomeSection from './welcomeSection';
import DBEcoSystemSection from './communitysection';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import WalletConnectOverlay from '@/utils/elements/WalletConnectOverlay';
import WalletConnect from '@/appcomponents/components/web3/walletconnect';

const compName='DBWalletConnection';
function DBWalletConnection() {
	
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

			<WelcomeSection pagename={'Wallet Connection'}/>
			
				<Stack spacing={3}>
					<WalletConnect />
				</Stack>
			
		</>
	);
}

export default DBWalletConnection;
