import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { matrixNodeStatus_DDOptions } from '@appcomponents/signalsroom/matrix/matrixconfig';
import { copyToClipboard2 } from '@appcomponents/utils/util';
import { maskWalletAddress } from '@appcomponents/web3/web3util';

import { IconButton } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import BadgeTwoToneIcon from '@mui/icons-material/BadgeTwoTone';

import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import WalletUtil from './WalletUtil';


const compName='PrimaryWalletCard';
const PrimaryWalletCard = () => {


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

  const clearMessage = ()=>{
	displayToastMessage(null,null);
  }



  return (
    <>
        {console.log(compName+': Rendering : ')}
        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
		<BuildCard clearMessage={clearMessage}/>
			        
    </>
  );
}


function BuildCard(props) {

  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletAddress=userInfo?.user_acc?.primary_wallet;
  
  
  const isActive=(walletAddress)?true:false;
  const statusValue='Available';//matrixNodeStatus_DDOptions.find(option => option.code === cardItem?.status)?.displayValue;
  const main=0;

  const nodeColor=(isActive)?'cuaternary.main':'warning.light';
  const bgColor=(isActive)?'background.paper':'border';

  const {openPopup} = WalletUtil();

  const openWallet = async (e) => {
	e.preventDefault();    
	props.clearMessage();
		
	const popupUrl = `/extpages/extopenwallet`; 
			
	// Data to send to the popup
	const dataBody = {
		wallet_address: walletAddress,            
		wallet_email: userInfo?.email
		
	};

	openPopup(popupUrl,dataBody);

	};
   

	return (

		<>
		        {console.log(compName+': Rendering : ',walletAddress)}
			<Stack className='background-glossy'  component={Card}	height="100%" p={3} direction="column" spacing={2}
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
			{/* <Box
				height={80} width={80}position="absolute" top={-10} left={-10}
				sx={{
					display: 'grid', placeItems: 'center', overflow: 'hidden',
					'&::before': {
						position: 'absolute',
						content: `"${statusValue}"`,
						fontSize: 8,
						width: '150%',
						height: 30,
						display: 'grid',
						placeItems: 'center',
						textTransform: 'uppercase',
						color: 'cuaternary.contrastText',
						fontWeight: 'bold',
						bgcolor: `${nodeColor}`,
						//bgcolor: 'cuaternary.main',
						transform: 'rotate(-45deg) translateY(-15px)',
						letterSpacing: '.1em',
						boxShadow: 27,
					},
					'&::after': {
						content: "''",
						position: 'absolute',bottom: 0,left: 0,zIndex: -1,
						width: 10,height: 10,bgcolor: 'cuaternary.dark',
						boxShadow: (theme) => `71px -70px ${theme.palette.cuaternary.dark}`,
					},
				}}
			/> */}
			<Stack direction="row" alignItems="center" justifyContent="space-between">					
						
				<BadgeTwoToneIcon fontSize='small' color="info"/>
				<Typography ml={1} textAlign="center" color='primary' variant="body2">{`Primary Wallet`}</Typography>
						

			</Stack>

			{
				<IconButton size="small" title='Node Wallet Address' onClick={() => copyToClipboard2(walletAddress)}>
						<AccountBalanceWalletIcon fontSize='small' color="info"/>					
						<Typography textAlign="center" variant="h5" component="h6">
							{maskWalletAddress(walletAddress)} 				
						</Typography>
				</IconButton>  

			}


     

			<Divider variant="middle" />

      
     		 <Divider variant="middle" />
			{isActive ? (
							<Stack direction="row" alignItems="center" justifyContent="space-between">
									<Button variant="contained" size='small' onClick={openWallet}>
										Open Wallet
									</Button>



							</Stack>
						) : (
							<>
								<Button variant="contained" color='success' size='small' onClick={openWallet} >
									Activate Wallet
								</Button>
								<Typography variant="caption">Please activate the wallet to perform transactions</Typography>
							</>
							
						)}
		</Stack>
		</>

	);
}




export default PrimaryWalletCard;
