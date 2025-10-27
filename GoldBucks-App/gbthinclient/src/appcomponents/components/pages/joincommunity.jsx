import React, { useRef,useState,useEffect } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import {useSelector} from 'react-redux'
import { readContracts,watchAccount,watchNetwork,getNetwork,switchNetwork,watchWalletClient } from '@wagmi/core';


// MUI
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
// Icons
import LoginIcon from '@mui/icons-material/Login';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';

// assets
import logo from '@/assets/images/logo/png/Color_logo_withbg.png';



import {SUCCESS_CODE} from '@appcomponents/utils/errorcodes.jsx';
import ToastDisplay from '../common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '../utils/constants.jsx';
import Web3Connector from '../web3/web3connector.jsx';
import { copyToClipboard2 } from '../utils/util.jsx';
import { maskWalletAddress } from '../web3/web3util.jsx';
import { Alert, AlertTitle, Grid } from '@mui/material';


import { URI_LOGIN, URI_SIGNUP } from '../api/URL.jsx';
import GoogleCaptcha from '@/utils/elements/googlecaptcha.jsx';
import AppUtil from '@/utils/helpers/apputils.jsx';
import MTXPublicAPI from '@appcomponents/api/mtxpublicapi.jsx';
import { matrixNodeStatus_DDOptions } from '../signalsroom/matrix/matrixconfig.jsx';


const compName='JoinCommunity';
const JoinCommunity = () => {

  const { sponsornode } = useParams();
  const { decrypt } = AppUtil();

  const sponornodeD=decrypt(sponsornode);
  
  const [toggleMessage, setToggleMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [variant, setVariant] = useState('');		// variant could be success, error, warning, info, or default

  const displayToastMessage = (variant, message) => {
    if(variant==null){
      setVariant(null);
      setToastMessage(null);
    }else{
      setVariant(variant);
      setToastMessage(message);
    }    
    setToggleMessage(!toggleMessage);
  };

  const {accountChangeEvent,chainChangeEvent,fetchWeb3Data} = Web3Connector();
  const unsubscribe = watchAccount((account) => {
    //console.log(compName+": watchAccount event received. Initiating web3 refresh",account);
    accountChangeEvent(account);

  });

  const watchNetworkChange = watchNetwork((network) =>
  {
    //console.log(compName+": watchNetwork event received. Initiating web3 refresh",network);    
    chainChangeEvent(network)
    
  });


  const fetchData = async () => {

    fetchWeb3Data();   
    console.log(compName+": Fetch data executed for Joining Screen");

  }


  useEffect(() => {        
      console.log(compName+": Use effect[] initialising..");
      fetchData(); 
  }, []);


  return (
    
    <>    
      {console.log(compName+': Rendering  : ')}



      <Card		elevation={20}
			      sx={{display: 'block',width: {xs: '95%',sm: '450px ',md: '50%',lg: '30%',},}}
		  >

        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} toastType={'FLAT'}/>
      
        <Stack direction="column" spacing={2}>
          <Box component="img" src={logo} width="80%" mx="auto" alt="slim logo" />


            {
              (sponornodeD)?
              (<>
                    <JoinPage sponornode={sponornodeD}  displayToastMessage={displayToastMessage}/>
              </>)
              :
              (<>
                    <Alert severity="error">	{/* ["error","info","success","warning"]*/}
                      <AlertTitle>Invalid Link</AlertTitle>
                      <Typography variant="body2" color="text.secondary" pb={2}>
                        Please check with your sponsor on the Link validity and retry again.
                      </Typography>    
                    </Alert> 
              </>)
            }

        </Stack>  
      </Card>
    
    </>
  );
};

function JoinPage(props) {

  const displayToastMessage=props.displayToastMessage;
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const [loginEnabled, setLoginEnabled] = useState(false);


  useEffect(() => {
        
    console.log(compName+": Use effect[] initialising..");
    //fetchData();   

  }, [walletInfo]);

  const [chipData, setChipData] = useState({ 'step1':true});
  const saveChipData = ( name, value) => {
    console.log(`${compName}: Saving Chipdata -- Name:'${name}' Value:'${value}' `);
    setChipData((prevSelItem) => ({...prevSelItem,[name]: value,})); 
  };


  const handleChipClick = (name) => {
    saveChipData(name, !chipData[name]);
  };

  function captchaCallBack(value) {
		console.log("Captcha value:", value);
		setLoginEnabled(value);
	}

	return (

			<Stack direction="column" spacing={2}>

				<div>
					<Typography variant="h1" fontWeight="light">
						Welcome!
					</Typography>
					<Typography variant="subtitle2" color="textSecondary">
						Join the community to start your passive income.
					</Typography>
				</div>

        {
          (!loginEnabled) && <GoogleCaptcha captchaCallBack ={captchaCallBack}/>
        }
        

        {
          (loginEnabled) &&
          <>
                
              <Divider >
                <Chip size="small" color="primary"  
                      label={(walletInfo?.walletAddress)?"Wallet Connected":"Connect your Wallet"} variant={(chipData?.step1)?"filled":"outlined"} 
                      onClick={() => handleChipClick('step1')} />
              </Divider>


              {
                (chipData?.step1) && <WalletConnect/>

              }

              {
                (walletInfo?.walletAddress) && <CreateNodeForm 
                                                  sponornode={props.sponornode}
                                                  displayToastMessage={displayToastMessage}/> 
              }
              
              <Divider/>

              <AccountForm displayToastMessage={displayToastMessage}/> 

              <Divider>
                <Chip label="END" variant="outlined" size="small" color="success"/>
              </Divider>
                
          
          </>

        }

		
			</Stack>

	);
}

function WalletConnect(props) {
  
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);

  return (
        <>
          {
            (walletInfo?.walletAddress)?
            (<>
                
                <Alert severity="info">	
                  <AlertTitle>Wallet Connected</AlertTitle>
        
                    <Typography textAlign="center" variant="h4" component="h6"
                      onClick={() => copyToClipboard2(walletInfo?.walletAddress)}
                    >
                            {maskWalletAddress(walletInfo?.walletAddress)}                   
                    </Typography>
                    <Typography variant="subtitle2" textAlign="center" color="textSecondary">
                        New node will be created for the above wallet.
                    </Typography> 
        
                </Alert> 
        
            </>)
            :
            (<>
        
                <Alert severity="error">	
                  <AlertTitle>Please connect your metamask wallet!</AlertTitle>
                </Alert> 
                <w3m-core-button id="web3-login-button"></w3m-core-button>
        
            </>)
        
          }        
        </>
  );

}

function CreateNodeForm(props) {

  const walletInfo = useSelector(state => state.userReducer.walletInfoSD)
  
  const  sponsornode  = props.sponornode
  const displayToastMessage=props.displayToastMessage;  
  const {createNode,validateJoining} = MTXPublicAPI();
  const [web3ReqProcessing, setWeb3ReqProcessing] = useState(false);
  const [pendingNodes, setPendingNodes] = useState(false);
  const [nodeMessage, setNodeMessage] = useState(null);
	const [node, setNode] = useState();
	
  const [formData, setFormData] = useState({ });
  const saveFormData = ( name, value) => {
    console.info(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;    
    saveFormData(name,value)        
  };

  const fetchData = async () => {
    
    saveFormData('sponsor_node_id',sponsornode);
    saveFormData('node_wallet_address',walletInfo?.walletAddress);

    const requestBody = {

      sponsor_node_id:sponsornode,                                                
      node_wallet_address: walletInfo?.walletAddress,
      
    };
    
    const responsedata = await validateJoining( requestBody);
    if( responsedata.responseCode === SUCCESS_CODE){  

      setNodeMessage(null);   
      setNode(responsedata.respObject?.node);  
      if(responsedata.respObject?.node){
        setPendingNodes(true);
      }

      console.log(compName+": Request succesful.",responsedata);  
    }else{
      //displayToastMessage(ERROR_TOAST,"Request failed: " + responsedata.responseMessage);
      setNodeMessage(responsedata.responseMessage);   

    }

	}

  const populateNValidate = () => {
    
    displayToastMessage(null,'');
    
    if(formData.sponsor_node_id == 0 || !formData.sponsor_node_id){
      displayToastMessage(ERROR_TOAST,"Sponsor node Id is invalid, please recheck the link");
      return false;
    }

    if(!formData.node_wallet_address || formData?.node_wallet_address == null || formData.node_wallet_address == ''){
      displayToastMessage(ERROR_TOAST,"Error in reading the Joiner Wallet address");
      return false;
    }

    if(!formData.name || formData?.name == null || formData.name == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Node Name ");
      return false;
    }

    // if(!formData.email || formData?.email == null || formData.email == ''){
    //   displayToastMessage(ERROR_TOAST,"Please enter a valid Email id ");
    //   return false;
    // }



    return true;
  }


  const create = async (e) => {
        
    e.preventDefault();   
    setWeb3ReqProcessing(true);
    if(populateNValidate()){

      const requestBody = {
        email: formData?.email,
        sponsor_node_id:formData?.sponsor_node_id,                                                
        node_wallet_address: formData?.node_wallet_address,
        name: formData?.name,

      };
      
      const responsedata = await createNode( requestBody);
  
      if( responsedata.responseCode === SUCCESS_CODE){  
                           
        if(responsedata.respObject?.node){
          displayToastMessage(SUCCESS_TOAST,responsedata.responseMessage);        
          setNode(responsedata.respObject?.node);  
        }else{
          setNodeMessage('Oops ! Something went wrong, Please try after sometime');   
        }

        console.log(compName+": Request succesful.",responsedata);  
      }else{
        displayToastMessage(ERROR_TOAST,"Request failed: " + responsedata.responseMessage);
        setNodeMessage('Error while creating Node! '+responsedata.responseMessage);   
      }


    }
    setWeb3ReqProcessing(false);

  };
 
  useEffect(() => {    
    console.log(compName+" CreateNodeForm : Use effect[] initialising");   
    fetchData();   
  }, []);

  useEffect(() => {    
    console.log(compName+" CreateNodeForm : Use effect[node] initialising");   
    //fetchData();   
  }, [node]);


	return (
		<Box component="form">
			{console.log(compName+': CreateNodeForm: Rendering  : ',formData,node)}
      {
        (nodeMessage==null)?
        (<>
        
          {
            (!node)?
            (
              <>

                    <Typography variant="body1" pt={2}>
                        Enter a prefered Node name to create your NODE.
                    </Typography> 
                
                    <TextField size="small" color="primary" autoFocus name="name" label="Node Name" 
                      margin="normal" variant="outlined" autoComplete="off" fullWidth				
                      onBlur={(e) => handleFieldChange(e)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <AllInclusiveIcon />
                          </InputAdornment>
                        ),
                      }}
                    />

                    

                    <>

                          <Button
                                sx={{
                                  mt: 2,
                                  color: 'primary.contrastText',
                                  ' &:not(:disabled)': {
                                    background: (theme) =>
                                      `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                                  },
                                  '&:hover': {
                                    background: (theme) =>
                                      `linear-gradient(90deg, ${theme.palette.primary.dark} 0%, ${theme.palette.secondary.dark} 100%)`,
                                  },
                                }}

                                type="submit"  variant="contained" disabled={web3ReqProcessing}
                                endIcon={
                                  web3ReqProcessing ? (
                                    <CircularProgress color="secondary" size={25} sx={{my: 'auto',}}/>
                                  ) : (
                                    <FlightTakeoffIcon />
                                  )
                                }
                                fullWidth
                                color="primary"
                                onClick={(e) => create(e)}
                              >
                                  {(web3ReqProcessing) ? 'Processing... Creating Node for you' :'Create Node'}
                          </Button>
                    
                    </>
 
                    
                      
              </>
            )
            :
            (
              <>

                {
                  (pendingNodes)?
                  (
                    <>
                        <NodeBox messageTitle={'Hey there !'} message={'You already have a Pending Node to be activated.'} bgcolor={'warning.light'} node={node}/>
                    </>
                  )
                  :
                  (
                    <>
                        <NodeBox messageTitle={'Congratulations !'} message={'Your Node is successfully created.'} bgcolor={'success.300'}  node={node}/>  
                    </>
                  )
                }

                  
              
              </>
            )
          }



        </>)
        :
        (<>

              {/* <NodeBox messageTitle={'Hey there !'} message={nodeMessage} bgcolor={'warning.light'} node={node}/> */}
              <Alert severity="warning">
                <AlertTitle>Alert</AlertTitle>
                <Typography variant="body2" color="text.secondary" pb={2}>
                  {nodeMessage}
                </Typography>    
 

              </Alert> 
              <Typography variant="body1" pt={2}>
                 * Please check with your referer if the link is not working.
                </Typography> 
          
        
        </>)


      }



		</Box>
	);
}

function AccountForm(props) {

  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

	const login = async (e) => {
		e.preventDefault();

		setIsLoading(true);
		
		setTimeout(() => {
			setIsLoading(false);
			navigate(URI_LOGIN);
		}, 1000);
	};


	return (
		<Box component="form">
			
      <Stack direction="column" spacing={2} alignContent={'center'}>
      
      <Stack direction="row" spacing={2}>

          <Button
                      sx={{
                        mt: 2,
                        color: 'primary.contrastText',
                        ' &:not(:disabled)': {
                          background: (theme) =>
                            `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.tertiary.main} 100%)`,
                        },
                        '&:hover': {
                          background: (theme) =>
                            `linear-gradient(90deg, ${theme.palette.primary.dark} 0%, ${theme.palette.tertiary.dark} 100%)`,
                        },
                      }}

                      type="submit"  variant="contained" disabled={isLoading}
                      endIcon={
                        isLoading ? (
                          <CircularProgress color="secondary" size={25} sx={{my: 'auto',}}/>
                        ) : (
                          <LoginIcon />
                        )
                      }
                      fullWidth
                      color="primary"
                      onClick={(e) => login(e)}
                    >
                      Login
            </Button>


      </Stack>

      <Stack direction="row" spacing={2} alignContent={'center'}>
          <Typography variant="subtitle2" color="textSecondary">
              Don't have an account?
					</Typography>
          
          <Link to={URI_SIGNUP} component={RouterLink}>
            SIGN UP.
          </Link> 
      </Stack>

      </Stack>

		</Box>
	);
}


function NodeBox(props) {

  const rewardname =props.messageTitle;
  const bgcolor =props.bgcolor;
  const desc =props.message;
  const validity ='Status: Pending';
  const node =props.node;

	return (
		<>

			<Stack component={Card}	height="100%" p={1} direction="column" spacing={1} 
				sx={{
					overflow: 'visible',
					transition: 'all 0.5s',
					position: 'relative',
					border:  0,
					borderColor:'primary.main',
					'&:hover': {
						transform: 'translateY(-10px)',
					},
				}}
			>
        <Box
          width="100%"
          height={220}
          bgcolor={bgcolor}
          borderRadius={5}
          display="grid"
          justifyContent="left"
          alignItems="center"
        >
          <Typography p={1} variant="subtitle1">
            {rewardname}
          </Typography>
          {
            (node) && 
            <>
              <Typography p={1} variant="subtitle1">
                Node Name: {node?.name}
              </Typography>
              <Typography p={1} variant="subtitle1">
                Node id: {node?.id}
              </Typography>
              <Typography p={1} variant="subtitle1">
                Sponsored by: {node?.sponsor_node_id}
              </Typography>
            </>
          }

          <Typography p={2} variant="body1">{desc}</Typography>

        </Box>

        <Stack mt={2} direction="row" justifyContent="space-between" alignItems="baseline">
          <Typography variant="caption">
            Status: {matrixNodeStatus_DDOptions.find(option => option.code === node?.status)?.displayValue}
          </Typography>
          {/* <Typography variant="subtitle1">Claim</Typography> */}
        </Stack>

			</Stack>
		</>
	);
}

export default JoinCommunity;
