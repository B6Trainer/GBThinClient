import { useState } from 'react';
import {useSelector} from 'react-redux'

import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PaidIcon from '@mui/icons-material/Paid';
import SellIcon from '@mui/icons-material/Sell';
import RefreshIcon from '@mui/icons-material/Refresh';
import DeleteIcon from '@mui/icons-material/Delete';

import { Alert, AlertTitle, IconButton, InputAdornment, TextField } from '@mui/material';
import { useEffect } from 'react';
import IMUSDManagerWeb3API from '../../web3/api/imusdmanagerweb3api';
import USDTWeb3API from '../../web3/api/usdtweb3api';
import IMUSDWeb3API from '../../web3/api/imusdweb3api';
import ToastDisplay from '../../common/toastdisplay';
import { ERROR_TOAST, SUCCESS_TOAST } from '../../utils/constants';
import { SUCCESS_CODE } from '../../utils/errorcodes';
import { constructTxnLink, maskWalletAddress } from '../../web3/web3util';

import LoadingOverlay from '@/utils/elements/LoadingOverlay';

const compName='SwapPannelSection';
function SwapPannelSection() {
	
	const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
	const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);

	const {approveAllowance : usdtApproval, getBalanceAndAllowance : checkUSDTBalance} = USDTWeb3API();
	const {approveAllowance : imuUSDApproval, getBalanceAndAllowance : checkIMUSDBalance} = IMUSDWeb3API();

	const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
 
	const displayToastMessage = (variant, message) => {
		if(variant == null){
			setVariant(null);
			setToastMessage('');
		}else{
			setVariant(variant);
			setToastMessage(message);
		}		
		setToggleMessage(!toggleMessage);
	};

	const [formData, setFormData] = useState({ });
	const saveFormData = ( name, value) => {
	  console.info(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
	  setFormData((prevSelItem) => ({
	  ...prevSelItem,[name]: value,
	  })); 
	};

	const fetchData = async () => {


		// Check for WalletConnection
		if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
			displayToastMessage(ERROR_TOAST,'Please connect your wallet.');
			console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
			saveFormData('imusd_value',0.0);
			saveFormData('imusd_allowance',0.0);
			saveFormData('imusd_value',0.0);
			saveFormData('imusd_allowance',0.0);
			return;
		}


		if(!walletInfo || !walletInfo?.validChain){
	
		  saveFormData('usdt_value',0.0);
		  saveFormData('usdt_allowance',0.0);
		  saveFormData('imusd_value',0.0);
		  saveFormData('imusd_allowance',0.0);
	  
		  console.log(compName+`: Wallet connected with Invalid chain`);
	
		}else{
	

			
			var imUSDValues=  await checkIMUSDBalance(walletInfo?.walletAddress,matrixPlanInfo?.imManagerAddress);   
			var imUSDBalance=(imUSDValues[0])?imUSDValues[0]:0;
			var imUSDAllowance=(imUSDValues[1])?imUSDValues[1]:0;
		
			saveFormData('imusd_value',imUSDBalance);
			saveFormData('imusd_allowance',imUSDAllowance);

			var usdtValues=  await checkUSDTBalance(walletInfo?.walletAddress,matrixPlanInfo?.imManagerAddress);   
			var usdtBalance=(usdtValues[0])?usdtValues[0]:0;
			var usdtAllowance=(usdtValues[1])?usdtValues[1]:0;
		
			saveFormData('usdt_value',usdtBalance);
			saveFormData('usdt_allowance',usdtAllowance);
		
		
			console.log(compName+`: Wallet connected with IMUSD contract- IMUSD Balance: ${imUSDBalance} Approved amount: ${imUSDAllowance} `);
	
	
		}
		   
	
	}

	const approveIMUSDAmount = async( amount) => {        
		
		displayToastMessage(null,null);
		amount = (amount)?amount:0;	
		var result=  await imuUSDApproval(matrixPlanInfo?.imManagerAddress,amount);   	
		if(result.responseCode=== SUCCESS_CODE){
		   	var respObj=result.respObj;	
		  	displayToastMessage(SUCCESS_TOAST,'Approved with txn : '+ constructTxnLink(respObj.txnHash));		  
		  	console.log(compName+"Approved with txn ",respObj.txnHash);   
	
		}else{
		  displayToastMessage(ERROR_TOAST,'Approval txn failed: '+result.responseMessage);
		}	
	
	}

	const approveUSDTAmount = async( amount) => {        
		
		displayToastMessage(null,null);
		amount = (amount)?amount:0;	
		var result=  await usdtApproval(matrixPlanInfo?.imManagerAddress,amount);   	
		if(result.responseCode=== SUCCESS_CODE){
		   	var respObj=result.respObj;	
		  	displayToastMessage(SUCCESS_TOAST,'Approved with txn : '+ constructTxnLink(respObj.txnHash));		  
		  	console.log(compName+"Approved with txn ",respObj.txnHash);   
	
		}else{
		  displayToastMessage(ERROR_TOAST,'Approval txn failed: '+result.responseMessage);
		}	
	
	}
	 
	useEffect(() => {    
		console.log(compName+"Use effect[walletInfo] initialising");   
		fetchData();   
	}, [walletInfo]);



	return (
		<>
			<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
			
			<section>
				<Grid container spacing={3}>

					<Grid item xs={12} sm={12} md={6}>
					
					{ 
						<>       
							<BuySellPannel displayToastMessage={displayToastMessage} formData={formData} 
											fetchData={fetchData} approveIMUSDAmount={approveIMUSDAmount}
											approveUSDTAmount={approveUSDTAmount}/>

	

						</>

     			    }
						
					</Grid>

					<Grid item xs={12} sm={12} md={6}>
					
					{ 
						<>       
							<WelcomeCard displayToastMessage={displayToastMessage} formData={formData} 
											fetchData={fetchData} approveIMUSDAmount={approveIMUSDAmount}
											approveUSDTAmount={approveUSDTAmount}/>

	

						</>

     			    }
						
					</Grid>




				</Grid>
			</section>
			
		</>
		
	);
}

function WelcomeCard(props) {

	const formData=props.formData;
	const fetchData=props.fetchData;
	const approveIMUSDAmount=props.approveIMUSDAmount;
	const approveUSDTAmount=props.approveUSDTAmount;
	const walletInfo = useSelector(state => state.userReducer.walletInfoSD);



	const removeIMUSDApproval = async (e) => {              
		e.preventDefault();    		
		
		await approveIMUSDAmount(0);   		
		
		fetchData();	
	}
	const removeUSDTApproval = async (e) => {              
		e.preventDefault();    		
		
		await approveUSDTAmount(0);   		
		
		fetchData();	
	}

	return (
		<Card className='background-glossy' sx={{height: '100%',display: 'grid',placeItems: 'center',}}>

		<Stack spacing={2}>			
			<Typography  variant="subtitle1" fontWeight="500" textTransform="uppercase">
					{`Your wallet summary:-  ${maskWalletAddress(walletInfo?.walletAddress)} `}
				<IconButton color="primary" aria-label="reload" size="small" onClick={fetchData}>
					<RefreshIcon fontSize="inherit" />
				</IconButton>
			</Typography>
			<Grid
				container
				className='background-glossy'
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
				<Grid item xs={12} sm={6} md={6}>
					<EarningCard title="USDT Balance" value={formData?.usdt_value} />
				</Grid>
				<Grid item xs={12} sm={6} md={6}>
					<EarningCard title="GB-USD Balance" value={formData?.imusd_value} />
				</Grid>
				<Grid item xs={12} sm={6} md={6}>

					<Stack direction={{xs: 'column', sm: 'row',}} spacing={2} width="100%">
						<EarningCard title="USDT Approved" value={formData?.usdt_allowance} />	
						<IconButton color="error" aria-label="reload" size="small" 
									onClick={removeUSDTApproval} title='Remove USDT approval'>
						<DeleteIcon fontSize="inherit" />
						</IconButton>
					</Stack>

				</Grid>
				<Grid item xs={12} sm={6} md={6}>
					<Stack direction={{xs: 'column', sm: 'row',}} spacing={2} width="100%">
						<EarningCard title="GB-USD Approved" value={formData?.imusd_allowance} />
						<IconButton color="error" aria-label="reload" size="small" 
									onClick={removeIMUSDApproval}  title='Remove GB-USDT approval'>
							<DeleteIcon fontSize="inherit" />
						</IconButton>
					</Stack>

				</Grid>
			</Grid>
		</Stack>

		</Card>
	);
}
function EarningCard({ title, value }) {
	return (
		<Stack spacing={0} p={3}>
			<Typography variant="subtitle1" textTransform="uppercase" color="text.tertiary">
				{title}
			</Typography>
			<Typography fontSize={20} color="text.highlight">{value}</Typography>
			<Typography variant="body1">Data from your wallet</Typography>
		</Stack>
	);
}

function BuySellPannel(props) {

	const formData=props.formData;
	const fetchData=props.fetchData;
	const approveIMUSDAmount=props.approveIMUSDAmount;
	const approveUSDTAmount=props.approveUSDTAmount;

	const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
	const matrixPlanInfo = useSelector(state => state.userReducer.matrixPlanSD);
	const displayToastMessage=props.displayToastMessage;
	const { buyIMUSD,sellIMUSD} = IMUSDManagerWeb3API();

	const [isLoading, setIsLoading] = useState(false);	
	const [web3ReqProcessing, setWeb3ReqProcessing] = useState(false);
	
	const [amount, setAmount] = useState();
	const [optionSelect , setOptionSelect] = useState('SELL');

	useEffect(() => {    
		console.log(compName+"Use effect[] initialising");   
		fetchData();   
	  }, []);


	const selectingBuyOrSell = async (e) => {
		e.preventDefault();

		setIsLoading(true);
		var selectedVal=e.target.value;
		setOptionSelect(selectedVal);		
		
		setIsLoading(false);

	};


	const approveUSDT = async (e) => {      
        
		e.preventDefault();    
		displayToastMessage(null,null);
		setWeb3ReqProcessing(true);

		if(!amount || amount <=0){
			displayToastMessage(ERROR_TOAST,"Please enter a valid amount!");
			setWeb3ReqProcessing(false);
			return;
		}
	
		await approveUSDTAmount(amount);   	
		setWeb3ReqProcessing(false);	
		fetchData();
	
	}


	const approveIMUSD = async (e) => {      
        
		e.preventDefault();    
		displayToastMessage(null,null);
		setWeb3ReqProcessing(true);

		if(!amount || amount <=0){
			displayToastMessage(ERROR_TOAST,"Please enter a valid amount!");
			setWeb3ReqProcessing(false);
			return;
		}
	
		await approveIMUSDAmount(amount);
		setWeb3ReqProcessing(false);	
		fetchData();
	
	}



	const buyAction = async () => {
        
		setWeb3ReqProcessing(true);

		if(!amount || amount <=0){
			displayToastMessage(ERROR_TOAST,"Please enter a valid amount!");
			setWeb3ReqProcessing(false);
			return;
		}

		var result=  await buyIMUSD(amount);  


		if(result.responseCode=== SUCCESS_CODE){
			var respObj=result.respObj;

			displayToastMessage(SUCCESS_TOAST,'Transaction Successful with txn : '+constructTxnLink(respObj.txnHash));
			console.log(compName+"Payment Successful with txn ",respObj.txnHash); 	
			setAmount(0);	

		}else{
			displayToastMessage(ERROR_TOAST,'Txn failed: '+result.responseMessage);
		}
		setWeb3ReqProcessing(false);
    };

	const sellAction = async () => {
        
		setWeb3ReqProcessing(true);

		if(!amount || amount <=0){
			displayToastMessage(ERROR_TOAST,"Please enter a valid amount!");
			setWeb3ReqProcessing(false);
			return;
		}

		var result=  await sellIMUSD(amount);  

		if(result.responseCode=== SUCCESS_CODE){
			var respObj=result.respObj;

			displayToastMessage(SUCCESS_TOAST,'Transaction Successful with txn : '+constructTxnLink(respObj.txnHash));
			console.log(compName+"Payment Successful with txn ",respObj.txnHash); 	
			setAmount(0);		

		}else{
			displayToastMessage(ERROR_TOAST,'Txn failed: '+result.responseMessage);
		}
		setWeb3ReqProcessing(false);
    };

	const refresh = async () => {
		setAmount(0);	
		fetchData();
	}


	return (

		<>
			{console.log(`${compName}: Rendering .... `,formData,amount)}

			<LoadingOverlay loading={web3ReqProcessing}>
				<Card 
					className='background-glossy'
					sx={{height: '100%',display: 'grid',placeItems: 'center',}}>
					<Stack p={1} spacing={2} direction="column" textAlign="center">
						<Typography variant="h3" fontWeight="500">
							Decentralized Swap Pannel
							<IconButton color="primary" aria-label="reload" size="small" onClick={refresh}>
								<RefreshIcon fontSize="inherit" />
							</IconButton>
						</Typography>
						<Typography variant="body2" color="text.tertiary" fontSize={15}>
							Enter the value of GB-USD to Swap
						</Typography>
						<Stack
							direction={{
								xs: 'column',
								sm: 'row',
							}}
							spacing={2}
							width="100%"
						>
							{/* <Button fullWidth disableElevation size="large"
									color={"success"} 							
									variant={(optionSelect == 'BUY')? 'contained' : 'outlined'}
									value='BUY'
								onClick={(e) => selectingBuyOrSell(e)}>
								BUY GB-USD
							</Button>
							<Button  fullWidth disableElevation size="large" color="warning" value='SELL'
									variant={(optionSelect == 'SELL')? 'contained' : 'outlined'}
								onClick={(e) => selectingBuyOrSell(e)}>
								SELL GB-USD
							</Button> */}
						</Stack>

						<TextField label="GBUSD Value" variant="outlined"placeholder="Enter GB-USD Value" fullWidth
										  onChange={(e) => {
											// Restrict the input to integer values only
											const value = e.target.value;
											if (/^\d*$/.test(value)) { // Test for only digits (no decimals)
											  setAmount(value);
											}
										  }}
										type='number'
										value={amount}
										InputProps={{
											startAdornment: (
												<InputAdornment position="start">
													<PaidIcon />
												</InputAdornment>
											),
											endAdornment: <InputAdornment position="end">.00</InputAdornment>,
										}}
						/>

						<ButtonSection optionSelect={optionSelect}
									formData={formData}
									// pay={(optionSelect == 'BUY')?buyAction:sellAction}
									// approve={(optionSelect == 'BUY')?approveUSDT:approveIMUSD}
									pay={(optionSelect == 'BUY')?buyAction:sellAction}
									approve={(optionSelect == 'BUY')?approveUSDT:approveIMUSD}
									amount={amount}
									web3ReqProcessing={web3ReqProcessing}
						/>


					</Stack>
				</Card>
			</LoadingOverlay>
		</>
		
	);
}

function ButtonSection(props) {

	const optionSelect=props.optionSelect;
	const amount=(props.amount)?props.amount:0;
	const formData=props.formData;
	const pay=props.pay;
	const approve=props.approve;
	const web3ReqProcessing=props.web3ReqProcessing;

	const sellCCY= (optionSelect == 'BUY')?'USDT' :'GB-USD';
	const buyCCY= (optionSelect == 'BUY')?'GB-USD' :'USDT';
	const buttonColor= (optionSelect == 'BUY')?'success' :'warning';
	const sellCCYBalance= (optionSelect == 'BUY')?formData?.usdt_value :formData?.imusd_value;
	const sellCCYAllowance= (optionSelect == 'BUY')?formData?.usdt_allowance :formData?.imusd_allowance;
	const receiveAmount =(optionSelect == 'BUY')?amount :amount;
	const validAmount =(amount>0);
	return (
			<>

				<>
					<Typography variant="body2"  >
						Enter the GBUSD value to Swap, Min Value: 1 GB-USD
					</Typography>

					
					
						<Typography variant="body2" pb={2}>
							{sellCCY} available: <b>{sellCCYBalance}</b>  Approved to Swap: <b>{sellCCYAllowance}</b>
						</Typography>    
					


					{
						(parseInt(sellCCYBalance) >= amount)?
						(
							<>

								{
									(amount >0) &&
									<>
										<Typography variant="body2" color="text.tertiary" fontSize={12}>
											Total {sellCCY} to be sent is <b>{amount}</b> and receive {buyCCY} <b>{receiveAmount}</b>
										</Typography>
									
									</>

								}

								{
									(parseInt(sellCCYAllowance) >= amount)?
									(
										<>
											<Button variant="contained" fullWidth disableElevation size="small" color={buttonColor}
													onClick={(e) => pay(e)} disabled={web3ReqProcessing || !validAmount}
											>
													Swap {(amount >0)? ` -  ${amount} ${'GB-USD'} `:''}
											</Button>
										</>
									)
									:
									(
										<>
										
											<Button variant="contained" fullWidth disableElevation size="small" color="secondary"
												onClick={(e) => approve(e)} disabled={web3ReqProcessing || !validAmount}
											>
													Approve{ (amount >0)? ` -  ${amount} 
														${sellCCY} 
														to buy 
														${receiveAmount}  ${buyCCY} `:''}
											</Button>
										
										</>
									)

								}
								
							</>
						)
						:
						(
							<>
							
									<Alert severity="warning">	{/* ["error","info","success","warning"]*/}
										<Typography variant="body2" color="text.primary" pb={1}>
											{`${sellCCY} available in your wallet [${sellCCYBalance} ] `}													
											
										</Typography>   
										<Typography variant="body2" color="text.primary" pb={2}>														
											{`is lesser than the entered amount [${amount} ] `}
											
										</Typography>   
									</Alert> 
							
							</>
						)

					}





				</>



			</>
	);

}

export default SwapPannelSection;
