import { forwardRef, useEffect, useState } from 'react';
import { CheckCircle } from 'react-bootstrap-icons';
import { useSelector } from 'react-redux';

import MatrixAPI from '@appcomponents/api/matrixapi.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { matrixTopUpLevel_DDOptions } from '@appcomponents/signalsroom/matrix/matrixconfig.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import DropDown from '@appcomponents/utils/dropdown.jsx';
import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';
import USDTWeb3API from '@appcomponents/web3/api/usdtweb3api.jsx';
import { EMPTY_ADDRESS, IM_USD } from '@appcomponents/web3/web3config.jsx';
import { constructTxnLink, maskWalletAddress } from '@appcomponents/web3/web3util.jsx';

// MUI
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import RefreshIcon from '@mui/icons-material/Refresh';

import Collapse from '@mui/material/Collapse';
import Fade from '@mui/material/Fade';
import Slide from '@mui/material/Slide';
import Zoom from '@mui/material/Zoom';

import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import Grid from '@mui/material/Grid';

import LoadingOverlay from '@/utils/elements/LoadingOverlay';
import Modal from '@basecomponents/modal';
import { IconButton } from '@mui/material';
import FunctionalUtil from '../utils/FunctionalUtil';
import { copyToClipboard2 } from '../utils/util';
import ComManagerWeb3API from '../web3/api/commanagerweb3api';
import IMUSDWeb3API from '../web3/api/imusdweb3api';

const FAILED_STATUS='FL';
const ACTIVE_STATUS='A';
const COMPLETED_STATUS='CP';
const CANCELED_STATUS='CL';

const compName='ActivateNodeModal';
const ActivateNodeModal = (props) => {

  
  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);
  const minJoinAmount =  matrixPlanInfo?.memberFee; 
  const minTopupAmount =  matrixPlanInfo?.topUpFee; 

  const comManagerAddress =  matrixPlanInfo?.comManagerAddress; 
  
  const {approveAllowance : usdtApproval, getBalanceAndAllowance : checkUSDTBalance} = USDTWeb3API();
	const {approveAllowance : imuUSDApproval, getBalanceAndAllowance : checkIMUSDBalance} = IMUSDWeb3API();

  const {joinMember,topUpMember} = ComManagerWeb3API();
  const {fetchAllowanceAndBalanceData}=FunctionalUtil();  

  const {activateNode,getNode,topUpNode} = MatrixAPI();
  const [modalUpdated, setModalUpdated] = useState(false);

  const selNodeId=props.selectedItem;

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

  const [nodeTXN, setNodeTxn] = useState();

  
  const [topupLevel, setTopupLevel] = useState();    
  const [topupLevelArray, setTopupLevelArray] = useState([]); 
  const [totalTopupAmount, setTotalTopupAmount] = useState(0); 

  const [nodeMappingList, setNodeMappingList] = useState({ });
  const [sponsorNode, setSponsorNode] = useState({ });
  const [parentNode, setParentNode] = useState({ });  
  const [nodeLevelArray, setNodeLevelArray] = useState([]);
  const [nodeLevelIdArray, setNodeLevelIdArray] = useState([]);

    
  useEffect(() => {    
    console.log(compName+"Use effect[] initialising");   
    fetchData();   
  }, []);

  const [web3ReqProcessing, setWeb3ReqProcessing] = useState(false);
  const [optionSelect , setOptionSelect] = useState(IM_USD);
  const selectingBuyOrSell = async (e) => {		
    e.preventDefault();		
		var selectedVal=e.target.value;
		setOptionSelect(selectedVal);				
	};

  const balance=(optionSelect == IM_USD)? formData?.imusd_value : formData?.usdt_value ;
  const allowance=(optionSelect == IM_USD)? formData?.imusd_allowance : formData?.usdt_allowance;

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
            
            //Filtering the Topup level which has already been completed.
            const levelValue = responsedata.respObject.node?.topup_level;
            setTopupLevel(levelValue);
            const filteredArray = matrixTopUpLevel_DDOptions.filter(option => parseInt(option.code) > parseInt(levelValue));
            setTopupLevelArray(filteredArray);


            var node_level_mapping_DTO_list =responsedata.respObject.node_level_mapping_DTO_list;

           const parentLevelNodeArray = [];
           const parentLevelNodeIdArray = [];
           node_level_mapping_DTO_list.forEach(item => {                            
              
              parentLevelNodeArray.push(item.parent_node_dto.node_wallet_address);
              parentLevelNodeIdArray.push(item.parent_node_dto.id);
              console.log(`${compName}: Parent level active nodes: ${item.parent_node_dto.id}  level: ${item.node_level_mapping_dto.parent_level}`);

              if(item.node_level_mapping_dto.parent_level === 1){
                  setParentNode(item.parent_node_dto);
              }

           });           
           setNodeLevelArray(parentLevelNodeArray);
           setNodeLevelIdArray(parentLevelNodeIdArray);

           console.log(`${compName}: Parent level active nodes:`,parentLevelNodeArray);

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
 
  const activateMyNode = async (node_txn,status,txnHash,amount,rewardsObject) => {
      
      console.log(`${compName}: Activating the node `,formData.id);
      const responsedata = await activateNode({ 
                                          email:userInfo?.email,
                                          node_id:formData.id,
                                          node_txn: node_txn,
                                          txn_hash: txnHash,
                                          amount:amount,
                                          paid_from_wallet: walletInfo?.walletAddress, 
                                          rewards_object: rewardsObject,      
                                          node_txn_status: status                                                
                                        });


      if( responsedata.responseCode === SUCCESS_CODE){
          
          setFormData( responsedata.respObject.node);   
          console.log(`${compName}: Success on Activating Node `,responsedata.respObject);
          setNodeTxn(responsedata.respObject.node_txn);
          fetchWalletData();
          return responsedata.respObject.node_txn;
      }
      else{
          console.error(`${compName}: Unable to Activate node. ` + responsedata.responseMessage);
          displayToastMessage(ERROR_TOAST,'Unable to update node activation TXN with status: '+status);
          return undefined;
      }
  

  }

  const topUpMyNode = async (node_txn,status,txnHash,amount,topupLevel,rewardsObject) => {
    
    const responsedata = await topUpNode({ 
                                        email:userInfo?.email,
                                        node_id:formData.id,
                                        node_txn: node_txn,
                                        txn_hash: txnHash,
                                        amount:amount,
                                        topup_level:topupLevel,
                                        paid_from_wallet:walletInfo?.walletAddress,
                                        rewards_object: rewardsObject,   
                                        node_txn_status: status                                                   
                                      });


    if( responsedata.responseCode === SUCCESS_CODE){
        
        setFormData( responsedata.respObject.node);   
        setNodeTxn(responsedata.respObject.node_txn);
        console.log(`${compName}: Success on TopUP node TXN activation:`,responsedata.respObject);
        fetchWalletData();
        return responsedata.respObject.node_txn;
    }
    else{        
        console.error(`${compName}: Unable to update TopUP node TXN: ` + responsedata.responseMessage);
        displayToastMessage(ERROR_TOAST,'Unable to update TopUp node TXN with status: '+status);
        return undefined;
    }


  }
 

  const approve = async (e,amount) => {      
        
    e.preventDefault();    
    clearMessage();
    setWeb3ReqProcessing(true);

    var result=  null;
    if(optionSelect == IM_USD){
      result=  await imuUSDApproval(comManagerAddress,amount);  
    }else{
      result=  await usdtApproval(comManagerAddress,amount);  
    }



    if(result.responseCode=== SUCCESS_CODE){
       var respObj=result.respObj;

      displayToastMessage(SUCCESS_TOAST,'Approved! Proceed with Payment');
      //setSuccessMessage('Approved with txn : '+ constructTxnLink(respObj.txnHash));
      console.log(compName+"Approved with txn ",respObj.txnHash);   

    }else{
      displayToastMessage(ERROR_TOAST,'Approval failed: '+result.responseMessage);
    }

    setWeb3ReqProcessing(false);

    fetchWalletData();

  }
  
  const processActivatePayment = async () => {
    
    clearMessage();    
    setWeb3ReqProcessing(true);

    console.log(`Activating Node for ${formData?.node_wallet_address} `);
    var activatingNodeTXN = await activateMyNode(undefined,ACTIVE_STATUS,undefined,matrixPlanInfo?.memberFee,undefined);

    if(activatingNodeTXN){

              
        var result=  await joinMember(walletInfo?.walletAddress,//_usdtSourceAddress
                                      sponsorNode?.node_wallet_address,//_sponsorAddress
                                      formData.node_wallet_address,//_memberAddress
                                      matrixPlanInfo?.memberFee,//amount
                                      nodeLevelArray,//_levelAddress
                                      optionSelect//Payment CCY
                                    );  


        if(result?.responseCode=== SUCCESS_CODE){
            var respObj=result.respObj;

            displayToastMessage(SUCCESS_TOAST,'Activation Successful with txn : '+constructTxnLink(respObj.txnHash));
            console.log(compName+"Activation Successful with txn ",respObj.txnHash); 

            setModalUpdated(true);

            var rewardsObject={
                                paid_ccy:optionSelect,
                                paid_from_wallet: walletInfo?.walletAddress,
                                txn_hash:respObj.txnHash,
                                member_node_id: formData.id,
                                sponsor_node_id: sponsorNode.id,
                                reward_amount: matrixPlanInfo?.memberFee,
                                node_id_level_array:nodeLevelIdArray,
                                rewards_category: 'JOINING'
                              }

            
            var completingStatus = await activateMyNode(activatingNodeTXN,COMPLETED_STATUS,respObj.txnHash,matrixPlanInfo?.memberFee,rewardsObject);

            if(!completingStatus){
              displayToastMessage(ERROR_TOAST,'Activation failed. Please reach to support with this TXN hash : '+constructTxnLink(respObj.txnHash));
            }

        }else{
            displayToastMessage(ERROR_TOAST,'Activation Txn failed: '+result?.responseMessage);
            await activateMyNode(activatingNodeTXN,FAILED_STATUS,result?.responseMessage,matrixPlanInfo?.memberFee,undefined);
        }


    }


    setWeb3ReqProcessing(false);
  };

  const processTopupPayment = async () => {
    
    clearMessage();    
    setWeb3ReqProcessing(true);

   // var parentWalletAddress=(parentNode?.node_wallet_address)?parentNode?.node_wallet_address:EMPTY_ADDRESS;

    var startLevel=parseInt(formData.topup_level);
    var endLevel=parseInt(topupLevel);

    console.log(`Total parents `,nodeMappingList);
    const topupParentsNodeArray = [];
    const topupParentsNodeMap = new Map();
    nodeMappingList.forEach(item => {         

      if(item.node_level_mapping_dto.parent_level > startLevel 
            && item.node_level_mapping_dto.parent_level <= endLevel ){      
          
          const key = item.node_level_mapping_dto.parent_level;
          topupParentsNodeMap.set(key, item.parent_node_dto);
      }

    });

    console.log(`Filtered parents `,topupParentsNodeMap);

    const eligibleTopupParentsArray = [];
    const eligibleTopupParentsIdArray = [];
    for (let currentLevel = startLevel+1; currentLevel <= endLevel; currentLevel++) {
      
      //var parentTopUpLevel= parseInt(topupParentsNodeArray[j].topup_level);
      var parentNodeDTO=topupParentsNodeMap.get(parseInt(currentLevel));
      var parentTopUpLevel= parseInt(parentNodeDTO?.topup_level);

      if(parentTopUpLevel >= currentLevel){
          var parentWalletAddress=(parentNodeDTO?.node_wallet_address)?parentNodeDTO?.node_wallet_address:EMPTY_ADDRESS;
          var parentId=(parentNodeDTO?.id)?parentNodeDTO?.id:0;
          eligibleTopupParentsArray.push(parentWalletAddress);  
          eligibleTopupParentsIdArray.push(parentId);
      }
      
      }

    console.log(`Activating Node topup for ${formData?.node_wallet_address} with Eligible parent level `,eligibleTopupParentsArray);
    var activatingNodeTXN = await topUpMyNode(undefined,ACTIVE_STATUS,undefined,totalTopupAmount,topupLevel,undefined);
    
    if(activatingNodeTXN){

      var result=  await topUpMember(walletInfo?.walletAddress,//_usdtSourceAddress
                                      sponsorNode?.node_wallet_address,//_sponsorAddress
                                      formData.node_wallet_address,//_memberAddress
                                      eligibleTopupParentsArray,//_parentAddressArray
                                      totalTopupAmount.toString(),//amount
                                      nodeLevelArray,//_levelAddress
                                      optionSelect//Payment CCY
                                    );  


      if(result.responseCode=== SUCCESS_CODE){
          var respObj=result.respObj;

          displayToastMessage(SUCCESS_TOAST,'Top up  Successful with txn : '+constructTxnLink(respObj.txnHash));

          console.log(compName+"Topup Successful with txn ",respObj.txnHash); 
          setModalUpdated(true);
          var rewardsObject={
            paid_ccy:optionSelect,
            paid_from_wallet: walletInfo?.walletAddress,
            txn_hash:respObj.txnHash,
            member_node_id: formData.id,
            sponsor_node_id: sponsorNode.id,
            reward_amount: totalTopupAmount,
            node_id_level_array:nodeLevelIdArray,
            sp_node_id_level_array:eligibleTopupParentsIdArray,
            rewards_category: 'TOPUP'
          }
          var completingStatus = await topUpMyNode(activatingNodeTXN,COMPLETED_STATUS,respObj.txnHash,totalTopupAmount,topupLevel,rewardsObject);

          if(!completingStatus){
            displayToastMessage(ERROR_TOAST,'Top update failed. Please reach to support with this TXN hash : '+constructTxnLink(respObj.txnHash));
          }


      }else{      
          displayToastMessage(ERROR_TOAST,'Top up Txn failed: '+result?.responseMessage);
          await topUpMyNode(activatingNodeTXN,FAILED_STATUS,result?.responseMessage,totalTopupAmount,topupLevel,undefined);
      }

    }

    setWeb3ReqProcessing(false);

  };

  const reload = async (e) => {      
        
    //e.preventDefault();    
    clearMessage();
    fetchData();

  }

  const onDDChangeEvent = (code,value,displayValue,name,id) => {    
    setTopupLevel( value); 
    var topUptimes=parseInt(code)-parseInt(formData?.topup_level);
    var topUpAmount=topUptimes*matrixPlanInfo?.topUpFee;
    setTotalTopupAmount(topUpAmount);
    //topupLevel=value;
  };



	const [type, setType] = useState('underline');
	const [maxWidth, setMaxWidth] = useState('xs');
	const [padding, setPadding] = useState('false');
	const [transition, setTransition] = useState('fade');
	

  return (
    <>
        {console.log(compName+': Rendering : ',allowance)}
        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

          <Modal
            type={type}
            openModal={true}
            maxWidth={maxWidth}
            padding={padding === 'true'}
            fnCloseModal={closeModal}
            title="Node Activation/TopUp"
            TransitionComponent={TRANSITIONS?.[transition] || FadeTransition}
          >
                    <LoadingOverlay loading={web3ReqProcessing}>
            <div>
              <ModalBody selCardItem={formData} myWalletInfo={walletInfo} reload={reload}/>

              <Divider />

              <Stack p={2} direction={{xs: 'column',sm: 'row',}} spacing={2} width="100%">
                            <Button fullWidth disableElevation size="small"
                                color={"success"} 							
                                variant={(optionSelect == 'IMUSD')? 'contained' : 'outlined'}
                                value='IMUSD'
                              onClick={(e) => selectingBuyOrSell(e)}>
                              Pay by IM-USD
                            </Button>
                            <Button  fullWidth disableElevation size="small" color="warning" value='USDT'
                                variant={(optionSelect == 'USDT')? 'contained' : 'outlined'}
                              onClick={(e) => selectingBuyOrSell(e)}>
                              Pay by USDT
                            </Button>

              </Stack>
              <Stack p={2} spacing={3}>

              <WalletAvailabilityCard  walletAddress={walletInfo?.walletAddress} formData={formData} optionSelect={optionSelect}
                                      />
              </Stack>
              <Divider />
              
              {(() => {

                  if (!formData.status) {                              
                    return (
                      <>
                        
                        <Typography variant="body2" color="textprimary">
                            Invalid Node
                        </Typography>
                      </>
                    );
                  }
                  else if (formData.status === 'A') {
                    return (
                      <>


                        <Stack p={3} spacing={3}>
                                
                          <Typography variant="subtitle1" color="success.700">
                              Node is active
                          </Typography>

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
                                <Typography variant="body2" color="textprimary">
                                    Select New Topup Level:
                                </Typography>
                              </Grid>

                              <Grid item xs={12} sm={6} md={6}>
                                  <DropDown                            
                                      ddName={"topup_level"}
                                      dd_Options={topupLevelArray}
                                      selectedValue={topupLevel} 
                                      onChange={onDDChangeEvent}
                                      isEditable={true}
                                    /> 
                              </Grid>

                            </Grid>

                          
                          <Typography variant="body2" color="textprimary">
                            Total Topup Amount: <b>{totalTopupAmount}</b> {optionSelect}
                          </Typography>

                        </Stack>

                            {
                                (!web3ReqProcessing)?
                                    (
                                        // (totalTopupAmount>((optionSelect == 'IMUSD')? formData?.imusd_allowance : formData?.usdt_allowance))?
                                        (totalTopupAmount>allowance)?
                                        (
                                            <>                                                

                                                {(() => {
                                                  if (totalTopupAmount > 0) {
                                                    return (
                                                      <Stack p={3} spacing={3}>
                                                        <Button variant="contained" onClick={(e) => approve(e, totalTopupAmount)}>
                                                            {`Approve ${totalTopupAmount} ${optionSelect} to Topup`} <CheckCircle/>
                                                          </Button>
                                                      </Stack>
                                                      
                                                    );
                                                  } else {
                                                    return (
                                                      <Typography variant="body2" color="textprimary">
                                                              Minimum Topup Amount : {minTopupAmount} {optionSelect}
                                                      </Typography>
                                                    );
                                                  }
                                                })()}
                                                
                                            </>
                                        )
                                        :
                                        (
                                            <>
                                                <hr/>
                                                {(() => {
                                                  if (totalTopupAmount > 0) {
                                                    return (
                                                      
                                                      <>
                                                          <Stack p={3} spacing={3}>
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

                                                                <Stack p={2} direction={{xs: 'column',sm: 'row',}} spacing={2} width="100%">
                                                                  <Grid item xs={12} sm={6} md={6}>
                                                                    <Typography variant="body2" color="textprimary">
                                                                    <b>{allowance}</b>{optionSelect} approved !
                                                                    </Typography>
                                                                  </Grid>

                                                                  <Grid item xs={12} sm={6} md={6}>
                                                                    <Button variant="contained" onClick={processTopupPayment}>
                                                                          Proceed to Pay <CheckCircle/>
                                                                    </Button>
                                                                  </Grid>
                                                                </Stack>

                                                              </Grid>     

                                                          </Stack>


                                                      </>
                                                    );
                                                  } else {
                                                    return (
                                                      <Stack p={3} spacing={3}>
                                                          <Typography variant="body2" color="textprimary">
                                                              Select the Topup Level to pay!
                                                          </Typography>
                                                      </Stack>   
                                                    );
                                                  }
                                                })()}



                                            </>
                                        )
                                  ):
                                  (
                                    <>
                                      <a>Please check the metamask for approval </a>
                                      <Button variant="contained" disabled >Processing ... </Button> 
                                    </>
                                  )
                            }  
                          
                      </>
                    );
                  } else if (formData.status === 'P'){
                    return (
                      <>
                                <Stack p={3} spacing={3}>
                                
                                <Typography variant="body2" color="warning.main">
                                    Node is Pending Activation
                                </Typography>
          
          
          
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
                

                                  {
                                    (!web3ReqProcessing)?
                                        (
                                            (minJoinAmount>allowance)?
                                            (
                                                <>
                                                    <Grid item xs={12} sm={6} md={8}>                                                  
                                                        {`Minimum Joining Amount :  ${minJoinAmount} ${optionSelect}`}
                                                    </Grid>

                                                    <Grid item xs={12} sm={6} md={6}>
                                                        <Button variant="contained"
                                                          onClick={(e) => approve(e, matrixPlanInfo?.memberFee)} type="submit">
                                                            {`Approve ${minJoinAmount} ${optionSelect}`} </Button> 
                                                    </Grid>
                                                  

                                                </>
                                            )
                                            :
                                            (
                                                <>

                                                    <Grid item xs={12} sm={6} md={6}>
                                                      <Typography variant="body2" color="textprimary">                                                      
                                                          {`${minJoinAmount} ${optionSelect} approved!`}
                                                      </Typography>                                   
                                                      <Typography variant="body2" color="textprimary">                                                      
                                                          {`Proceed with Payment`}
                                                      </Typography>                                                  
                                                    </Grid>

                                                    <Grid item xs={12} sm={6} md={6}>
                                                        <Button variant="contained" 
                                                          onClick={processActivatePayment} type="submit">Pay Amount</Button> 
                                                    </Grid>

                                                </>
                                            )
                                      ):
                                      (
                                        <>
                                                    <Grid item xs={12} sm={6} md={6}>
                                                      <Typography variant="body2" color="textprimary">
                                                          Please check the metamask for approval
                                                      </Typography>                                                  
                                                    </Grid>

                                                    <Grid item xs={12} sm={6} md={6}>
                                                          <Button variant="contained" disabled >Processing ... </Button>  
                                                    </Grid>

                                        </>
                                      )
                                  }


                              </Grid>
                          

                          
                          </Stack>
                      </>
                    );
                  }
                  else {
                  return (

                    <>                  
                      <Typography variant="body2" color="textprimary">
                          Account is disabled
                      </Typography>
                    </>
                  );
                  }
                  })()
              }       

            </div>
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

      <Stack p={3} spacing={3}>
        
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
                    element2={<Feature title={"Direct Referals: "}  value={cardItem.direct_matrix}/>}/>

        <GetIn2Row element1={<Feature title={"Sponsor id: "}  value={cardItem.sponsor_node_id}/>}
                    element2={ <Feature title={"Parent Node Id: "}  value={cardItem.parent_node_id}/>}/>




          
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

function WalletAvailabilityCard({walletAddress, formData, optionSelect }) {

  const [view, setView] = useState(false);

  const balance=(optionSelect == 'IMUSD')? formData?.imusd_value : formData?.usdt_value ;
  const allowance=(optionSelect == 'IMUSD')? formData?.imusd_allowance : formData?.usdt_allowance;

	return (

    <>

      <Stack direction="row" alignItems="center" justifyContent="space-between">

        <Typography pt={1} variant="subtitle1" fontWeight="500"
          onClick={() => copyToClipboard2(walletAddress)}>
          Paying Wallet: {maskWalletAddress(walletAddress)} 
        </Typography>

        <Button size="small" variant="contained" startIcon={<ArrowDropDownIcon />} onClick={()=>setView(!view)}>
          View 
        </Button>

      </Stack>

      {
        view && 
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

          <Grid item xs={12} sm={6} md={6}>
            <WalletDataCard title={`${optionSelect} Available`} value={balance} />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <WalletDataCard title={`${optionSelect} Approved`} value={allowance} />
          </Grid>
        </Grid>
      }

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

export default ActivateNodeModal;
