import React, {useRef, useState, useEffect,forwardRef} from 'react';
import { CheckCircle} from 'react-bootstrap-icons'
import {useSelector} from 'react-redux'

import {SUCCESS_CODE} from '@appcomponents/utils/errorcodes.jsx';
import MatrixAPI from '@appcomponents/api/matrixapi.jsx';
import { CASH_REWARD, matrixTopUpLevel_DDOptions } from '@appcomponents/signalsroom/matrix/matrixconfig.jsx';

import { maskWalletAddress ,maskTXNHash, constructTxnLink} from '@appcomponents/web3/web3util.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';

// MUI
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';

import RefreshIcon from '@mui/icons-material/Refresh';

import Slide from '@mui/material/Slide';
import Collapse from '@mui/material/Collapse';
import Fade from '@mui/material/Fade';
import Zoom from '@mui/material/Zoom';
import Grid from '@mui/material/Grid';
import Modal from '@basecomponents/modal';
import { IconButton } from '@mui/material';


import LoadingOverlay from '@/utils/elements/LoadingOverlay';
import FunctionalUtil from '../../utils/FunctionalUtil';
import { copyToClipboard2 } from '../../utils/util';
import ComRewardsWeb3API from '../../web3/api/comrewardsweb3api';
import { IM_USD } from '../../web3/web3config';

const compName='RedeemReward';
const RedeemReward = (props) => {
 
  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);

  const comManagerAddress =  matrixPlanInfo?.comManagerAddress; 
 
  
  const {redeemCashReward}=ComRewardsWeb3API();  
  const {fetchAllowanceAndBalanceData,processNodeLevelMapping}=FunctionalUtil();  

  const {redeemReward,getNode,markReward} = MatrixAPI();
  const [modalUpdated, setModalUpdated] = useState(false);

  //const rewardClaimData=props.selectedItem;
  const selNodeId=props.selectedItem?.node_id;

  const [rewardClaimData, setRewardClaimData] = useState(props?.selectedItem);

  const [toggleMessage, setToggleMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [variant, setVariant] = useState('');

  const clearMessage = () => {
    setToastMessage('');
    setVariant('');
  };

  const displayToastMessage = (variant, message) => {
    setVariant(variant);
    setToastMessage(message);
    setToggleMessage(!toggleMessage);
  };


  const [formData, setFormData] = useState({ });
  const saveFormData = ( name, value) => {
    console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };

  
 
  const [nodeMappingList, setNodeMappingList] = useState({ });
  const [sponsorNode, setSponsorNode] = useState({ });
  //const [parentNode, setParentNode] = useState({ });  
  const [nodeLevelArray, setNodeLevelArray] = useState([]);
  const [nodeLevelIdArray, setNodeLevelIdArray] = useState([]);
    
  useEffect(() => {    
    console.log(compName+"Use effect[] initialising");   
    fetchData();   
  }, []);

  useEffect(() => {    
    console.log(compName+"Use effect[rewardClaimData] initialising");   
    
  }, [rewardClaimData]);

  const [web3ReqProcessing, setWeb3ReqProcessing] = useState(false);

  const closeModal = () => {
    props.closeFunction(modalUpdated);
    clearMessage();    
  };

  const fetchData = async () => {

    if(userInfo?.email !=null){

        // Fetch the node details
        if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
            displayToastMessage(ERROR_TOAST,'Please connect your wallet to access the Node details.');
            console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
            return;
        }
        
        const responsedata = await getNode({ 
                                            email:userInfo?.email,
                                            node_id:selNodeId                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
            setFormData( responsedata.respObject.node);   
            setNodeMappingList(responsedata.respObject.node_level_mapping_DTO_list);   
            setSponsorNode(responsedata.respObject.sponsor_node); 
                        

            const { parentLevelNodeArray,
                    parentLevelNodeIdArray
                    } = processNodeLevelMapping(responsedata.respObject?.node_level_mapping_DTO_list);
          
           //setParentNode(parent_node_dto);      
           setNodeLevelArray(parentLevelNodeArray);
           setNodeLevelIdArray(parentLevelNodeIdArray);

           console.log(`${compName}: Parent level active nodes:`,parentLevelNodeArray,parentLevelNodeIdArray);

           console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);
        }
        else{
           console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);

           displayToastMessage(ERROR_TOAST,responsedata.responseMessage);

        }

        fetchWalletData();
  

    }else{
        
        displayToastMessage(ERROR_TOAST,"Unable to fetch Node details.");
        console.error(`${compName}: Unable to fetch details. `);
    }
   

  }


  const fetchWalletData = async () => {

       
        var dataSet= await fetchAllowanceAndBalanceData(walletInfo?.walletAddress,comManagerAddress);
        var imUSDBalance= (dataSet?.imusd_value)?dataSet?.imusd_value:0.0;
        var imUSDAllowance=(dataSet?.imusd_allowance)?dataSet?.imusd_allowance:0.0;
        var usdtBalance= (dataSet?.usdt_value)?dataSet?.usdt_value:0.0;
        var usdtAllowance=(dataSet?.usdt_allowance)?dataSet?.usdt_allowance:0.0;
       
      
        saveFormData('imusd_value',imUSDBalance);
        saveFormData('imusd_allowance',imUSDAllowance);
        saveFormData('usdt_value',usdtBalance);
        saveFormData('usdt_allowance',usdtAllowance);
    
        console.log(compName+`: Wallet connected with balance: `,dataSet);
  
  }
 

  const reload = async (e) => {      
        
    //e.preventDefault();    
    clearMessage();
    fetchData();

  }

 


  const claimedReward = async (txnResult) => {        

    console.log(rewardClaimData);

    
      var rewardsObject={
        paid_ccy:IM_USD,
        paid_from_wallet: walletInfo?.walletAddress,
        txn_hash:txnResult,
        member_node_id: selNodeId.id,
        sponsor_node_id: sponsorNode.id,
        reward_amount: rewardClaimData?.amount,
        node_id_level_array:nodeLevelIdArray,
        rewards_category: 'CASHREWARD'
      }

      rewardClaimData.txn_hash=txnResult;
      var request ={
        email:userInfo?.email,
        reward_id:CASH_REWARD,  
        reward_claim: rewardClaimData,      
        rewards_object: rewardsObject,    
      }

      const responsedata = await redeemReward(request);

      if( responsedata.responseCode === SUCCESS_CODE){                       
        setRewardClaimData( responsedata.respObject.reward_claim);
        displayToastMessage(SUCCESS_TOAST,'Redeemed successfully Completed. TXN: '+constructTxnLink(txnResult));        
        console.log(`${compName}: Redeemed successfully `,responsedata.respObject);
      }
      else{        
        displayToastMessage(ERROR_TOAST,'Redeem Status Update failed. Please contact support');        
        console.error(`${compName}: Redeem succesful, Status Update failed. ` + responsedata.responseMessage);
      }

      
  }

  const redeemWeb3Reward = async () => {     
  

        var result= await redeemCashReward(walletInfo?.walletAddress,// Reward receiving member address
                                          sponsorNode?.node_wallet_address,//sponsor address
                                          rewardClaimData?.amount,//amount
                                          nodeLevelArray,//_levelAddress
                                          IM_USD//Payment CCY
                                        );


          if(result.responseCode=== SUCCESS_CODE){
            var respObj=result.respObj;
            
            displayToastMessage(SUCCESS_TOAST,'Redeem Successful with txn : '+constructTxnLink(respObj.txnHash));
            console.log(compName+"Redeem Successful with txn ",respObj.txnHash); 
      
            setModalUpdated(true);            
            claimedReward(respObj.txnHash);
            return true;

          }else{
      
            displayToastMessage(ERROR_TOAST,'Redeem Txn failed: '+result.responseMessage);
            return false;
          }



  }
 
  
  const markRewardToRedeem = async (markingAction) => {        

      
      var request ={
        email:userInfo?.email,
        reward_id:CASH_REWARD,  
        reward_claim: rewardClaimData,  
        marking_action:markingAction
      }

      const responsedata = await markReward(request);

      if( responsedata.responseCode === SUCCESS_CODE){         
               
        setRewardClaimData(responsedata.respObject.reward_claim);
        //displayToastMessage(SUCCESS_TOAST,'Reward marking action successful. ');        
        console.log(`${compName}: Reward marking action successful `,responsedata.respObject);
        return true;
      }
      else{
        
        displayToastMessage(ERROR_TOAST,'Reward marking for redemption failed. Please contact support');        
        console.error(`${compName}: Reward marking for redemption failed. ` + responsedata.responseMessage);
        return false;
      }

      
  }

  const redeem = async () => {        

    setWeb3ReqProcessing(true);
    var markStatus=await markRewardToRedeem(true);
    
    if(markStatus){
      var redeemW3Status= await redeemWeb3Reward();
      if(redeemW3Status){

      }else{
        markStatus= await markRewardToRedeem(false);
      }
    }

    setWeb3ReqProcessing(false);
      
  }


	const [type, setType] = useState('underline');
	const [maxWidth, setMaxWidth] = useState('xs');
	const [padding, setPadding] = useState('false');
	const [transition, setTransition] = useState('fade');
	

  return (
    <>
        {console.log(compName+': Rendering : ')}
        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

          <Modal
            type={type}
            openModal={true}
            maxWidth={maxWidth}
            padding={padding === 'true'}
            fnCloseModal={closeModal}
            title="Redeem Cash Reward"
            TransitionComponent={TRANSITIONS?.[transition] || FadeTransition}
          >
          
          <LoadingOverlay loading={web3ReqProcessing}>
            
              <ModalBody selCardItem={formData} myWalletInfo={walletInfo} reload={reload}/>

              <Divider />

              
              {/* <Stack p={1} direction="row" alignItems="center" width='100%' justifyContent="space-between"> */}
              <Stack p={2} spacing={3} alignItems="center">

              {
                (rewardClaimData.status === 'AP')?
                (
                  <>
                      <Grid item xs={12} sm={12} md={12}>                      
                            <Typography p={2}color='green' fontSize={25}>{`Cash Reward : IMUSD ${rewardClaimData?.amount}`}</Typography>                  
                           <Button fullWidth disableElevation size="small"
                                color={"success"} 							
                                variant={'contained'}                                
                              onClick={(e) => redeem()}>
                              Redeem Reward
                            </Button>
                      </Grid>
                  </>
                )
                :
                (
                  <>
                  {
                    (rewardClaimData.status === 'CM')?
                      (
                        <>
                            <Grid item xs={12} sm={12} md={12}>      
                                  <Typography p={2}color='green' fontSize={25}>
                                    {`Reward Claimed Successfully`}
                                  </Typography>                    
                                  <Typography color='green' fontSize={15}>
                                    {`Cash Reward : IMUSD ${rewardClaimData?.amount}`}
                                    
                                  </Typography>                  
                                  <Typography color='green' fontSize={12}>
                                    {(rewardClaimData?.claimed_date)?
                                      `Claimed on ${rewardClaimData?.claimed_date}`
                                      :``}
                                  </Typography> 
              
                                
                            </Grid>
                        </>
                      )
                      :
                      (
                        <>
                        
                        </>
                      )
                    }
                  </>
                )
              }

                </Stack>

                <Divider />

              <Stack p={2} spacing={3}  alignItems="center">

              <WalletAvailabilityCard  walletAddress={walletInfo?.walletAddress} 
                                        formData={formData} 
                                      />
              </Stack>
              <Divider />
   

            
            </LoadingOverlay>
          </Modal>

        
    </>
  );
}

const SlideTransition = forwardRef((props, ref) => <Slide direction="up" ref={ref} {...props} />);
const CollapseTransition = forwardRef((props, ref) => <Collapse orientation="vertical" ref={ref} {...props} />);
const FadeTransition = forwardRef((props, ref) => <Fade ref={ref} {...props} />);
const ZoomTransition = forwardRef((props, ref) => <Zoom ref={ref} {...props} />);

const TRANSITIONS = {
	slide: SlideTransition,
	collapse: CollapseTransition,
	fade: FadeTransition,
	zoom: ZoomTransition,
};


function ModalBody(props) {
  const cardItem=props.selCardItem;

	return (
		<>

      <Stack p={2} spacing={3}>
        
      <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography textAlign="center" variant="h4" component="h6" color="primary"
            onClick={() => copyToClipboard2(cardItem.node_wallet_address)}
            >
              Node Wallet: {maskWalletAddress(cardItem.node_wallet_address)} 
                
            </Typography>

            <IconButton color="primary" aria-label="reload" size="small" 
                onClick={(e) => props?.reload()}>
              <RefreshIcon fontSize="inherit" />
            </IconButton>
      </Stack >


        <GetIn2Row element1={<Feature title={"Node id: "}  value={cardItem.id}/>}
                    element2={<Feature title={"Node name: "}  value={cardItem.name}/>}/>

        
        <GetIn2Row element1={
                    <Feature title={"Top up level: "}  
                    value={matrixTopUpLevel_DDOptions.find(option => option.code === cardItem?.topup_level)?.displayValue}/>}
                    element2={<Feature title={"Direct Referrals: "}  value={cardItem.direct_matrix}/>}/>





          
        </Stack>

		</>
	);
}

function WalletDataCard({ title, value }) {
	return (
		<Stack spacing={0} p={3}>
			<Typography variant="subtitle2" textTransform="uppercase" color="text.tertiary">
				{title}
			</Typography>
			<Typography color='green' fontSize={25}>${value?.toLocaleString()}</Typography>
			<Typography variant="caption">From your connected wallet</Typography>
		</Stack>
	);
}

function GetIn2Row({ element1, element2 }) {
	return (

    <Grid
        container
        sx={{
          borderRadius: 1,
          overflow: 'hidden',
          bgcolor: 'background.paper',
          boxShadow: 26,
          '--Grid-borderWidth': '0px',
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
            {element1}
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
            {element2}
        </Grid>
      </Grid>

	);
}

function WalletAvailabilityCard({walletAddress, formData }) {

  
  const usdtBalance = formData?.usdt_value;
  const imUSDBalance = formData?.imusd_value;

	return (

    <>
 
        <Grid
            container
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

          <Grid item xs={12} sm={12} md={12}>
            
          <Stack width='100%' direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="subtitle1" fontWeight="500" 
            onClick={() => copyToClipboard2(walletAddress)}>
            Your Wallet's Current Balance: {maskWalletAddress(walletAddress)} 
          </Typography>
          </Stack>
          </Grid>


          <Grid item xs={12} sm={6} md={6}>
            <WalletDataCard title={`IM-USD Balance`} value={imUSDBalance} />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <WalletDataCard title={`USDT Balance`} value={usdtBalance} />
          </Grid>
        </Grid>
 
  </>
	);
}

function Feature({ title,value, addSX, ...props }) {
	return (
		<Stack
			direction="row"
			spacing={2}
			alignItems="center"
			sx={{
				transition: 'transform .3s',
				'&:hover': {
					transform: 'translateX(10px)',
					'& .MuiTypography-root': {
						color: (theme) => theme.palette.secondary.dark,
					},
				},
				...addSX,
			}}
			{...props}
		>

			<Typography variant="body2" color="textprimary">
				{title}
			</Typography>
      <Typography variant="body2" color="textprimary">
				{value}
			</Typography>
		</Stack>
	);
}

export default RedeemReward;
