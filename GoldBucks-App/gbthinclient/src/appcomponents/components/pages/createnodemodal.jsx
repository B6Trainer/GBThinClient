import React, {useRef, useState, useEffect,forwardRef} from 'react';
import {  ArrowsFullscreen ,  HandThumbsUpFill, HandThumbsDownFill, CreditCard, XSquareFill} from 'react-bootstrap-icons'
import {useSelector} from 'react-redux'


import {SUCCESS_CODE} from '@appcomponents/utils/errorcodes.jsx';
import { maskWalletAddress ,maskTXNHash, constructTxnLink, validateWalletAddress} from '@appcomponents/web3/web3util.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import { copyToClipboard2 } from '@appcomponents/utils/util';
import MatrixAPI from '@appcomponents/api/matrixapi.jsx';
import USDTAvailabilityCard from './USDTAvailabilityCard.jsx';

// MUI
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AccountBalanceWalletTwoToneIcon from '@mui/icons-material/AccountBalanceWalletTwoTone';
import BadgeTwoToneIcon from '@mui/icons-material/BadgeTwoTone';

import Slide from '@mui/material/Slide';
import Collapse from '@mui/material/Collapse';
import Fade from '@mui/material/Fade';
import Zoom from '@mui/material/Zoom';
import Grid from '@mui/material/Grid';
import CardHeader from '@basecomponents/cardHeader';
import Modal from '@basecomponents/modal';
import TextField from '@mui/material/TextField';



const compName='CreateNodeModal';
const CreateNodeModal = (props) => {

  
  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);

  const parentNode=(props.parnetNode)?props.parnetNode:0;
  const sponsorNode=(props.sponsorNode)?props.sponsorNode:1;
  
  const {createNode,getNextParentNode} = MatrixAPI();

  const [modelUpdated, setModelUpdated] = useState(false);  
  
  const [toggleMessage, setToggleMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [variant, setVariant] = useState('');

  const clearMessage = () => {
    setToastMessage('');
    setVariant('');
  };
  const setErrorMessage = (message) => {
    displayToastMessage(ERROR_TOAST,message);
  };
  const setSuccessMessage = (message) => {
    displayToastMessage(SUCCESS_TOAST,message);
  };
  
  const displayToastMessage = (variant, message) => {
    setVariant(variant);
    setToastMessage(message);
    setToggleMessage(!toggleMessage);
  };

  const [parentNodeDTO, setParentNodeDTO] = useState();

  const [formData, setFormData] = useState({ });
  const saveFormData = ( name, value) => {
    console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };



  const handleFieldChange = (e) => {
    const { name, value } = e.target;    
    saveFormData(name,value)        
  };

  
  const handleWalletAddressFieldChange = (e) => {  

    const { name, value } = e.target;  

    var validAddress=(validateWalletAddress(value)==null)? true:false;     
    
    if(validAddress){
      saveFormData(name,value)   
    }else{
      setErrorMessage("Invalid wallet address format: "+value);
    }
        
  };


  const onDDChange = (event) => {
    var {value, id , name}= event;
    saveFormData( name,value); 
  };
  
  const onElementChange = (changedData) => {
    saveFormData(changedData.name,changedData.value); 
  };
  
  const fetchData = async () => {

    if(userInfo?.email !=null){

        // Fetch the node details
        if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
            setErrorMessage('Please connect your wallet to access the Node details.');
            console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
            return;
        }
        
        const responsedata = await getNextParentNode({ 
                                            email:userInfo?.email,
                                            node_id:parentNode                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
          
          if(responsedata.respObject.node){
            setParentNodeDTO(responsedata.respObject.node); 
            var newParentId=responsedata.respObject.node.id;
            if(parentNode != 0 && parentNode != newParentId){
              setErrorMessage(`Selected Parent node ${parentNode} has reached the direct matrix level.
                                 New parent ${newParentId} from the tree is auto selected.`);               
            }
            saveFormData('parent_node_id',responsedata.respObject.node.id);             
            console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);
          }else{
            console.error(`${compName}: Didnt receive a valid Next Parent Node details. `);
            setErrorMessage('Unable to find Next valid parent node. Please contact support'); 
          }

        }
        else{
           console.error(`${compName}: Unable to fetch Next Parent Node details. ` + responsedata.responseMessage);
           setErrorMessage(responsedata.responseMessage);

        }


    }else{
        
        setErrorMessage("Unable to fetch details.");
        console.error(`${compName}: Unable to fetch details. `);
    }
   

  }
    
  useEffect(() => {        

    console.log(`${compName}: Use effect[] initialising`);     
    saveFormData('sponsor_node_id',sponsorNode);  
    saveFormData('parent_node_id',parentNode);   
    fetchData();

  }, []);
 

  const closeModal = () => {
    clearMessage(); 
    props.closeFunction(modelUpdated);
   
  };

  const populateNValidate = () => {
    
    clearMessage();  
    
    if(formData.parent_node_id == 0 || !formData.parent_node_id){
      setErrorMessage("Please enter a valid Parent node Id ");
      return false;
    }
    
    if(formData.sponsor_node_id == 0 || !formData.sponsor_node_id){
      setErrorMessage("Please enter a valid Sponsor node Id ");
      return false;
    }

    if(!formData.name || formData?.name == null || formData.name == ''){
      setErrorMessage("Please enter a valid Node Name ");
      return false;
    }

    if(!formData.node_wallet_address || formData?.node_wallet_address == null || formData.node_wallet_address == ''){
      setErrorMessage("Please enter a Joiner Wallet address");
      return false;
    }

    var check = validateWalletAddress(formData.node_wallet_address)
    if(check != null){
      setErrorMessage(check);
      return false;
    }

    return true;
  }

  
  const create = async () => {
    
      
    if(populateNValidate()){

      const requestBody = {
        email: userInfo?.email,
        user_email:userInfo?.email,                                                
        node: formData,

      };

      console.log(compName+': Submitting request ',requestBody);  
      const responsedata = await createNode( requestBody);
  
      if( responsedata.responseCode === SUCCESS_CODE){  
        setSuccessMessage(responsedata.responseMessage);               
        setModelUpdated(true);
        console.log(compName+": Request succesful.",requestBody);  
      }else{
          setErrorMessage("Request failed: " + responsedata.responseMessage);
      }


    }

  };

  const ModalTitle ='New Node';
  const ModalBody =CreateModalBody(formData,handleFieldChange);
  const ModalFooter =CreateModalFooter(create,modelUpdated);
  

  return (
    <>
        {console.log(compName+': Rendering : ',formData)}

        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
        <BuildModal modalTitle={ModalTitle} modalBody={ModalBody} 
                    modalFooter={ModalFooter} closeModal={closeModal}

        />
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



function CreateModalBody(formData,handleFieldChange) {

	return (
		<>

      <Card type="section">
        <CardHeader
          title="Create New Node"
          subtitle="Enter the details for new node creation"
        />

          <Stack p={2} spacing={3}>
        
      
              <Grid item xs={12} sm={12} md={12}>
                <TextField
                  label="Node Name"
                  onChange={handleFieldChange}
                  value={formData.name}
                  name='name'
                  variant="outlined"
                  fullWidth
                  helperText="Node Names will help you to easily identify your nodes"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <BadgeTwoToneIcon />
                      </InputAdornment>
                    ),
                    inputProps: {
                      autoComplete: 'off',
                      maxLength: 40, 
                    },
                  }}
                />
              </Grid>
         

            
              <Grid item xs={12} sm={12} md={12}>
                <TextField label="Joiner Wallet Address" variant="outlined" 
                name='node_wallet_address'
                initialValue ={formData.node_wallet_address}
                onChange={handleFieldChange}
                helperText="Please enter the new joiner's wallet Address" fullWidth 
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AccountBalanceWalletTwoToneIcon />
                    </InputAdornment>
                  ),
                  inputProps: {
                    autoComplete: 'off',
                  },
                }}
                />

              </Grid>

            

          
              <Grid item xs={12} sm={12} md={12}>
                <TextField
                  name='sponsor_node_id' 

                  value={formData.sponsor_node_id}
                  onChange={handleFieldChange}
                  label="Sponsor Node"
                  variant="outlined"
                  fullWidth
                  helperText="This id will be the Sponsor/Direct referrer"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AccountCircleIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>



                   
              <Grid item xs={12} sm={12} md={12}>
                <TextField
                  label="Parent Node"
                  name='parent_node_id'
                  value={formData.parent_node_id}
                  onChange={handleFieldChange}
                               
                  variant="outlined"
                  fullWidth
                  helperText="This will be the parent level id"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AccountCircleIcon />
                      </InputAdornment>
                    ),
                    inputProps: {
                      autoComplete: 'off',
                    },
                  }}
                />
              </Grid>
            


            



            <Divider />


              
          </Stack>
      </Card>

		</>
	);
}


function CreateModalFooter(create,modelUpdated) {

	return (
		<>

      <Card type="section">
        {

            (modelUpdated)?(

              <Typography textAlign="center" variant="h6" component="h6"

              >
                New Node is created. Proceed with Activation.
                  
              </Typography>
            )

            :
            (
              <Grid item xs={12} sm={6} md={6}>
                  <Button variant="contained" 
                      onClick={create} type="submit">Create Node</Button> 
              </Grid>

            )


        }



      </Card>

		</>
	);
}

function BuildModal(props) {

  const [isBasicModal, setIsBasicModal] = useState(true);
	const [type, setType] = useState('underline');
	const [maxWidth, setMaxWidth] = useState('xs');
	const [padding, setPadding] = useState('false');
	const [transition, setTransition] = useState('fade');

  const ModalTitle =props.modalTitle;
  const ModalBody =props.modalBody;
  const ModalFooter =props.modalFooter;
  const closeModal =props.closeModal;

	const openModal = () => {
		setIsBasicModal(true);
	};

  return (
    <>

        <Modal
				type={type}
				openModal={isBasicModal}
				maxWidth={maxWidth}
				padding={padding === 'true'}
				fnCloseModal={closeModal}
				title={ModalTitle}
				TransitionComponent={TRANSITIONS?.[transition] || FadeTransition}
			>


          {
            ModalBody
          }

          
          <Divider />
          
          {
            ModalFooter
          }
				
			  </Modal>
         
        
    </>
  );

}


export default CreateNodeModal;
