import React, { useEffect, useState } from 'react'
import {useSelector,useDispatch} from 'react-redux'

import GroupsIcon from '@mui/icons-material/Groups';
import Diversity2Icon from '@mui/icons-material/Diversity2';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

// MUI
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { Divider, IconButton, Tooltip } from '@mui/material';
import { constructTxnLink, maskWalletAddress } from '@/appcomponents/components/web3/web3util';
import ComManagerWeb3API from '@/appcomponents/components/web3/api/commanagerweb3api';
import IMUSDManagerWeb3API from '@/appcomponents/components/web3/api/imusdmanagerweb3api';
import IMTransferServiceWeb3API from '@/appcomponents/components/web3/api/imtransferserviceweb3api';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import LoadingOverlay from '@/utils/elements/LoadingOverlay';
import FunctionalUtil from '@/appcomponents/components/utils/FunctionalUtil';
import ComRewardsWeb3API from '@/appcomponents/components/web3/api/comrewardsweb3api';

const compName='EmergencyStopSection';
function EmergencyStopSection() {
	
	const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  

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

	const {mapContract : CMmapContract} = ComManagerWeb3API();
	const {mapContract : IMMmapContract ,setEmergencyStop : IMMEmergencyStop} = IMUSDManagerWeb3API();
	const {mapContract : IMTransmapContract,setEmergencyStop : IMTransEmergencyStop} = IMTransferServiceWeb3API();
	const {mapContract : CRmapContract,setEmergencyStop : CREmergencyStop} = ComRewardsWeb3API();

	const {fetchAllowanceAndBalanceData} = FunctionalUtil();

	const [data, setData] = useState([]);
	const [web3ReqProcessing, setWeb3ReqProcessing] = useState(false);

	const fetchData = async () => {

		const size=matrixPlanInfo?.size;
		const level=matrixPlanInfo?.level;

		const communityContAddress=matrixPlanInfo?.comManagerAddress;
		const appConfigAddress=matrixPlanInfo?.appConfigAddress;
		const usdtAddress=matrixPlanInfo?.usdtAddress;
		const imManagerAddress=matrixPlanInfo?.imManagerAddress;
		const transferServiceAddress=matrixPlanInfo?.transferServiceAddress;
		const comRewardsAddress=matrixPlanInfo?.comRewardsAddress;

		const STATS_DATA = [
			{
				id: 1, color: 'success.main',name: 'Community Manager',
				displayValue: communityContAddress,Icon: AllInclusiveIcon,
				mapcontract:true, emergencystop:false
			},
			{
				id: 2, color: 'secondary.main',name: 'App Config Address',
				displayValue: appConfigAddress,Icon: GroupsIcon,
				mapcontract:false, emergencystop:true
			},

			{
				id: 3, color: 'info.main',name: 'IMUSD Manager',
				displayValue: imManagerAddress, Icon: PeopleOutlineIcon,
				mapcontract:true, emergencystop:true
			},
			{
				id: 4, color: 'success.main',name: 'Transfer Service',
				displayValue: transferServiceAddress, Icon: PeopleOutlineIcon,
				mapcontract:true, emergencystop:true
			},
			{
				id: 5,color: 'cuaternary.main',name: 'Rewards Manager',
				displayValue: comRewardsAddress, Icon: Diversity2Icon,
				mapcontract:true, emergencystop:true
			}
		
		];

		setData(STATS_DATA);

	}

	const performContractMapping = async (contractAddress) => {
		setWeb3ReqProcessing(true);
		var result;
		if(contractAddress === matrixPlanInfo?.comManagerAddress){
			result= await CMmapContract();			
		}else if(contractAddress === matrixPlanInfo?.imManagerAddress){
			result= await IMMmapContract();			
		}else if(contractAddress === matrixPlanInfo?.transferServiceAddress){
			result= await IMTransmapContract();			
		}else if(contractAddress === matrixPlanInfo?.comRewardsAddress){
			result= await CRmapContract();
		}

		if(result?.responseCode=== SUCCESS_CODE){
			var respObj=result.respObj;
	 
		   displayToastMessage(SUCCESS_TOAST,'Approved with txn : '+ constructTxnLink(respObj.txnHash));
		   //setSuccessMessage('Approved with txn : '+ constructTxnLink(respObj.txnHash));
		   console.log(compName+"Approved with txn ",respObj.txnHash);   
	 
		 }else{
		   displayToastMessage(ERROR_TOAST,'Approval failed: '+result?.responseMessage);
		 }

		setWeb3ReqProcessing(false);

	}

	const performEmergencyStop = async (contractAddress,status) => {
		setWeb3ReqProcessing(true);
		var result;
		if(contractAddress === matrixPlanInfo?.imManagerAddress){
			result= await IMMEmergencyStop(status);			
		}else if(contractAddress === matrixPlanInfo?.transferServiceAddress){
			result= await IMTransEmergencyStop(status);			
		}
		else if(contractAddress === matrixPlanInfo?.comRewardsAddress){
			result= await CREmergencyStop(status);			
		}

		if(result?.responseCode=== SUCCESS_CODE){
			var respObj=result.respObj;
	 
		   displayToastMessage(SUCCESS_TOAST,'Emergeny Stop Updated Successfully!!  txn : '+ constructTxnLink(respObj.txnHash));
		   //setSuccessMessage('Approved with txn : '+ constructTxnLink(respObj.txnHash));
		   console.log(compName+"Emergeny Stop Updated with txn ",respObj.txnHash);   
	 
		 }else{
		   displayToastMessage(ERROR_TOAST,'Emergeny Stop Update failed: '+result.responseMessage);
		 }

		setWeb3ReqProcessing(false);

	}

	useEffect(() => {    
		console.log(compName+": Use effect[matrixPlanInfo] initialising");          
		fetchData();
	}, [matrixPlanInfo]);


	return (
		<>
		    {console.log(compName+': Rendering : ',data)}
			<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
			
			<LoadingOverlay loading={web3ReqProcessing}>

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
							
							borderBottom: 'var(--Grid-borderWidth) solid',
							borderColor: 'border',
						},
					}}
				>
					<Stack p={1} direction="row" alignItems="center" justifyContent="space-between">
						<Typography variant="subtitle1" fontSize={30}>
											Emergency Stop Section                                 
						</Typography>

						{/* <IconButton color="primary" aria-label="reload" size="small" title='Refresh'
							onClick={(e) => reload()}>
							<RefreshIcon fontSize="inherit" />
						</IconButton> */}
					</Stack >
					<Stack p={1}  spacing={3} alignItems="left" >
						{data.map((stat) => (
							<Grid container width="100%"
								sx={{							
									borderRadius: 1,
									overflow: 'hidden',
									bgcolor: 'background.paper',
									boxShadow: 26,
									'--Grid-borderWidth': '1px',
									borderTop: 'var(--Grid-borderWidth) solid',
									borderLeft: 'var(--Grid-borderWidth) solid',
									borderRight: 'var(--Grid-borderWidth) solid',
									borderColor: 'border',
									'& > div': {
										
										borderBottom: 'var(--Grid-borderWidth) solid',
										borderColor: 'border',
									},
								}}
							>
								<DataSection statData={stat} performContractMapping={performContractMapping} 
								performEmergencyStop={performEmergencyStop}
								key={stat.id}/>
							</Grid>
						))}
					</Stack>

				</Grid>
			</LoadingOverlay>
		</>

	);
}

function DataSection({ statData ,performContractMapping ,performEmergencyStop}) {
	const { name,displayValue, color, Icon,mapcontract, emergencystop } = statData;


	return (
		<Stack p={1} direction="row" spacing={3} alignItems="center" >
			{/* <Icon sx={{ fontSize: 30, color,}} color="disabled"/> */}
			<span>
			<Stack p={1} direction="row" spacing={3} alignItems="center" >
				<Typography color={color} variant="h5" textTransform="uppercase">
					{name}:
				</Typography>
				{
					(displayValue) && <Typography fontSize={15}>{maskWalletAddress(displayValue)}</Typography>
				}
			</Stack>

			<Stack p={1} direction="row" spacing={3} alignItems="center" >

				<Tooltip title={"Map Contracts"} arrow>
				<IconButton
					aria-label="edit" color={"info"} size="small"
					disabled={!mapcontract}
					sx={{ fontSize: 12 ,
						
					}}                                    
					onClick={() => performContractMapping(displayValue)}
				>
					Map Contract <LocalHospitalIcon fontSize="medium" />
				</IconButton>
				</Tooltip>

				<Tooltip title={"Emergency Stop"} arrow>
				<IconButton
					aria-label="edit" color={"info"} size="small"
					disabled={!emergencystop}
					sx={{ fontSize: 12 ,
						...(emergencystop && {
						animation: 'blink 1s infinite',
						'@keyframes blink': {
							'0%': { opacity: 1 },
							'50%': { opacity: 0 },
							'100%': { opacity: 1 }
						}
						})
					}}                                    
					onClick={() => performEmergencyStop(false)}// Need to modify this
				>
					Emergency Stop <LocalHospitalIcon fontSize="medium" />
				</IconButton>
				</Tooltip>


			</Stack>
				
			</span>
			<Divider/>
		</Stack>

	);
}

export default EmergencyStopSection;
