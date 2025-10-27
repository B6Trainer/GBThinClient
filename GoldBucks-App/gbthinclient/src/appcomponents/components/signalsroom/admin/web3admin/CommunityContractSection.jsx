import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';



import getDefaultChartsColors from '@helpers/getDefaultChartsColors';
import Chart from 'react-apexcharts';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import RefreshIcon from '@mui/icons-material/Refresh';
import { IconButton, LinearProgress } from '@mui/material';



import AppConfigWeb3API from '@/appcomponents/components/web3/api/appconfigweb3API';
import AppconfigContract from './appconfigcontract';



import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';

const compName='CommunityContractSection';
function CommunityContractSection() {

	
	const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
	
	
	const {getOwner,getWalletDetails,updateAdminWallets} = AppConfigWeb3API();
	const [adminAccess, setAdminAccess] = useState(false);
	const [loading, setLoading] = useState(false);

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
		if(variant == null){
			setVariant(null);
			setToastMessage('');
		}else{
			setVariant(variant);
			setToastMessage(message);
		}		
		setToggleMessage(!toggleMessage);
	};

	const fetchData = async () => {

		setLoading(true);
		if(!walletInfo || !walletInfo?.validChain){
		  console.warn(compName+`: Wallet connected with Invalid chain`);
		  displayToastMessage(ERROR_TOAST,'Please connect your wallet to a valid chain.');
		}else{
	
			if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
			  displayToastMessage(ERROR_TOAST,'Please connect your wallet to access the USDT details.');
			  console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
	
			  return;
			}
	
			var OwnerAddress=  await getOwner();   			
	
			if(walletInfo?.walletAddress === OwnerAddress){
			  var appConfigDetails=  await getWalletDetails();   
			  setFormData(appConfigDetails);
			  setAdminAccess(true);
			  console.log(compName+`: Response from Config Contract `,appConfigDetails);
			}else{
			  setAdminAccess(false);
			}

			saveFormData('owner_address',OwnerAddress);
			
	
		}
		setLoading(false);
	 
	}
	 
	  
	const handleFieldChange = (e) => {
	const { name, value } = e.target;    
	saveFormData(name,value)        
	};
	
	const handleSubmit = async (event) => {
		//event.preventDefault();
		//setWeb3ReqProcessing(true);

		setLoading(true);
		if(!walletInfo || !walletInfo?.validChain){
			console.warn(compName+`: Wallet connected with Invalid chain`);
			displayToastMessage(ERROR_TOAST,'Please connect your wallet to a valid chain.');
		}else{

			if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
				displayToastMessage(ERROR_TOAST,'Please connect your wallet to access the USDT details.');
				console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);

				return;
			}

			
			var responsedata=  await updateAdminWallets(formData?.company_wallet,
															formData?.trading_wallet,
															formData?.founder_wallet);   

			if( responsedata.responseCode === SUCCESS_CODE){

				displayToastMessage(SUCCESS_TOAST,'Admin wallets updated successfully.');
				console.log(`${compName}: Admin wallets updated successfully.`);
			}
			else{          
				displayToastMessage(ERROR_TOAST,'Admin wallets updation failed');
				console.error(`${compName}: Admin wallets updation failed. ` + responsedata.responseMessage);
			}
					
			
		}

		setLoading(false);
		//setWeb3ReqProcessing(false);
		
	};
	
	const reload = async (e) => {            
		fetchData();
	}


	useEffect(() => {    
		console.log(compName+": Use effect[] initialising");          
		fetchData();
	  }, [walletInfo]);
	
	useEffect(() => {    
		console.log(compName+": Use effect[walletAddress] initialising");          
		fetchData();
	}, [walletInfo?.walletAddress]);
	

	return (
		<section>

			<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
			<IconButton color="primary" aria-label="reload" size="small" title='Refresh'
                          onClick={(e) => reload()}>
							Refresh
                        <RefreshIcon fontSize="inherit" />
                      </IconButton>
			{loading &&  <LinearProgress color={'primary'} />}
			<Grid container spacing={3}>
				<Grid item xs={12} sm={12} md={6}>
					<AppconfigContract adminAccess={adminAccess} 
											formData={formData}
											handleFieldChange={handleFieldChange}
											handleSubmit={handleSubmit}
											/>
				</Grid>
				<Grid item xs={12} sm={12} md={6}>
					<Grid container spacing={3}>
						<Grid item xs={12} sm={12} md={12}>
							
						</Grid>

						<Grid item xs={12} sm={6} md={6}>
							<JoiningFeeTile formData={formData}/>
						</Grid>
						<Grid item xs={12} sm={6} md={6}>
							<TopupFeeTile  formData={formData}/>
						</Grid>


					</Grid>
				</Grid>
			</Grid>
		</section>
	);
}

function SectionContainer({ children, background }) {
	return (
		<Card
			sx={{
				position: 'relative',
				height: '100%',
			}}
		>
			<Box position="absolute" top="0" bottom="0" left="0" right="0">
				{background}
			</Box>
			{children}
		</Card>
	);
}


const joinersGraphConfig = {
	options: {
		colors: getDefaultChartsColors(3),
		chart: {
			toolbar: {
				show: false,
			},
			sparkline: {
				enabled: true,
			},
			parentHeightOffset: 0,
		},
		stroke: {
			curve: 'straight',
			width: 1,
		},
		markers: {
			size: 4,
		},
		grid: {
			show: false,
		},
		xaxis: {
			show: false,
		},
		tooltip: {
			enabled: false,
		},
		yaxis: {
			show: false,
		},
	},
	series: [
		{
			name: 'series-1',
			data: [5, 7, 7, 9, 8, 10, 11, 8, 7, 6, 9, 7, 10, 11],
		},
	],
};

function JoiningFeeTile(props) {
	const formData = props.formData;
	const amount=(formData?.min_deposit)?formData.min_deposit:0.0;

	useEffect(() => {    
		console.log(compName+": Use effect[] initialising");          

	}, [formData]);

	return (
		<SectionContainer
			background={
				<Chart
					options={joinersGraphConfig.options}
					series={joinersGraphConfig.series}
					type="area"
					style={{
						position: 'absolute',
						bottom: '-10px',
						left: '-10px',
						right: '-10px',
					}}
					width="100%"
					height="30%"
				/>
			}
		>
			<Stack spacing={0} direction="column" width="100%" justifyContent="center" alignItems="center">
				<Typography variant="subtitle1" fontSize={30} color={'success.main'}>
					{amount?.toLocaleString()} 
				</Typography>
				<Typography variant="subtitle1" component="span">
					USDT
                </Typography>
				<Typography variant="subtitle1">Minimum Joining Fee</Typography>
				<Typography variant="subtitle2" color="text.secondary" pb={2}>
					Any New Metizen joining the community will have to pay the above Joining Fee.
				</Typography>
			</Stack>
		</SectionContainer>
	);
}
const topupGraphConfig = {
	options: {
		colors: getDefaultChartsColors(4),
		chart: {
			toolbar: {
				show: false,
			},
			sparkline: {
				enabled: true,
			},
			parentHeightOffset: 0,
		},
		stroke: {
			curve: 'straight',
			width: 1,
		},
		markers: {
			size: 4,
		},
		grid: {
			show: false,
		},
		xaxis: {
			show: false,
		},
		tooltip: {
			enabled: false,
		},
		yaxis: {
			show: false,
		},
	},
	series: [
		{
			name: 'series-1',
			data: [5, 7, 7, 10, 8, 10, 7, 6, 7, 7, 8, 7, 11, 10],
		},
	],
};

function TopupFeeTile(props) {

	const formData = props.formData;
	const amount=(formData?.min_deposit)?formData.min_deposit:0.0;

	useEffect(() => {    
		console.log(compName+": Use effect[] initialising");          

	}, [formData]);

	return (
		<SectionContainer
			background={
				<Chart
					options={topupGraphConfig.options}
					series={topupGraphConfig.series}
					type="area"
					style={{
						position: 'absolute',
						bottom: '-10px',
						left: '-10px',
						right: '-10px',
					}}
					width="100%"
					height="30%"
				/>
			}
		>
			<Stack spacing={0} direction="column" width="100%" justifyContent="center" alignItems="center">
				<Typography variant="subtitle1" fontSize={30} color={'success.main'}>
					{amount.toLocaleString()}
				</Typography>
				<Typography variant="subtitle1" component="span">
					USDT
                </Typography>
				<Typography variant="subtitle1">Mimumum Top up Fee</Typography>
				<Typography variant="subtitle2" color="text.secondary" pb={2}>
						Above mentioned value is the minimum top up Fee.
				</Typography>
			</Stack>
		</SectionContainer>
	);
}

export default CommunityContractSection;
