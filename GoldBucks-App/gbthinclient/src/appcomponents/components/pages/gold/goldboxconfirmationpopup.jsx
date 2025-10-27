import { useState } from 'react';
import { useSelector } from 'react-redux';

import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import { Grid, InputAdornment, LinearProgress, Stack, TextField } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Fade from '@mui/material/Fade';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';

import { GBXAU } from '@/utils/constants/appconstants';
import TollIcon from '@mui/icons-material/Toll';
import TokenIcon from '@mui/icons-material/Token';
import WalletDetails from '../wallet/walletdetails';
import ToastDisplay from '../../common/toastdisplay';
import { ERROR_TOAST, SUCCESS_TOAST } from '../../utils/constants';
import { SUCCESS_CODE } from '../../utils/errorcodes';
import GoldBoxAPI from '../../api/goldboxapi';
import { constructTxnLink } from '../../web3/web3util';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 350,
  height: 650,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const compName='GoldBoxConfirmationPopup: ';
export default function GoldBoxConfirmationPopup(props) {

  const userInfo = useSelector(state => state.userReducer.userSD)
  
  const userAcc=userInfo?.user_acc;
  const title = `Gold Box Upgrade`;
  const desc = 'Enter the gold amount to upgrade the gold box';
  const goldBoxDetail = props.goldBoxDetail;
  
	const [gbxDetail, setGbxDetail] = useState(goldBoxDetail);   

  const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
  
	
	const displayToastMessage = (variant, message) => {
	  setVariant(variant);
	  setToastMessage(message);
	  setToggleMessage(!toggleMessage);
	};

  const {upgradeGBX} = GoldBoxAPI();
  
  
  const handleClose=props.closePopup;  
  const [upgradeAmount, setUpgradeAmount] = useState(0);
  const [confirmPayment, setConfirmPayment] = useState(false);
  const [upgradeTxnHash, setUpgradeTxnHash] = useState();
  const joinCCY = GBXAU;

  const handleUpgradeAmount = (e) => {
		const { name, value } = e.target;    
		setUpgradeAmount(value)        
	};

  const closeModal = () => {      
    setUpgradeAmount(0);   
    handleClose(upgradeTxnHash);
    
  }

  const minimumUpgradeAmount=0.25;
  const confirm = () => {          
    
    if(upgradeAmount >= minimumUpgradeAmount ){        
        processPayment(true);
    }else{
        setConfirmPayment(false);
        displayToastMessage(ERROR_TOAST,'Minimum upgrade amount is 0.25 GBXAU');

    }

  }

  const upgradeGoldBox = () => {          
    
    if(upgradeAmount >= minimumUpgradeAmount ){
        //handleClose(joinCCY,upgradeAmount)
        setConfirmPayment(true);
    }else{
        setConfirmPayment(false);        
        displayToastMessage(ERROR_TOAST,'Minimum upgrade amount is 0.25 GBXAU');
    }

  }

  const processPayment = async () => {
      
      if(!gbxDetail){
        displayToastMessage(ERROR_TOAST,"Gold Box details unavailable to proceed ");
      }
  
      setLoading(true);
      const requestBody = {
        email: userInfo?.email,
        user_email:userInfo?.email,                                                
        gold_box_id: gbxDetail?.gold_box_id,
        amount: upgradeAmount
      };
    
      const responsedata = await upgradeGBX( requestBody);
      let result=false;
      if( responsedata.responseCode === SUCCESS_CODE){          
        console.log(compName+": Request succesful.",responsedata);  
        let respObj=responsedata.respObject;
        let goldBox=respObj?.gold_box;    
        let txnHash=respObj?.txn_hash;                
        setGbxDetail(goldBox);			
        setUpgradeTxnHash(txnHash);
        displayToastMessage(SUCCESS_TOAST,"Gold Box upgraded!");
        result= true;
      }else{
        console.error("Gold Box upgrade request failed: " + responsedata.responseMessage);
        displayToastMessage(ERROR_TOAST,"Gold Box upgrade request failed: "+responsedata.responseMessage);
        result= false;
      }
  
      setLoading(false);
      
      return result;
    };
  
  const [loading, setLoading] = useState(false);


  return (

      <>

      <Modal

        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={closeModal}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        
        <Fade in={open}>
        
          <Box sx={style}  alignItems="center"  className='background-glossy' >
          <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} />
          {loading &&  <LinearProgress color={'primary'} />}
          <WaitingOverlay loading={loading}>
          
          <Stack direction="column" alignItems="center" justifyContent="space-between">
            <Typography  sx={{ mt: 2 , mb: 1}} id="transition-modal-title" variant="h3" component="h3" color={'white'}>
                {title}
            </Typography>

            <Typography textAlign="center" title='Created Date' variant="subtitle1" component="h5">{gbxDetail?.gold_box_id}</Typography>	
            {
                desc && 
                <Typography id="transition-modal-description" sx={{ mt: 2 }} variant="h5" component="h5" color={'white'}>
                {desc}
              </Typography>
            }


          <Grid item xs={12} sm={12} md={12} alignContent={'center'}>              
						<WalletDetails walletAddress={userAcc?.primary_wallet} displayToastMessage={displayToastMessage} simplebalance={true}/>	
					</Grid>

            
            <Stack direction="column" sx={{ mt: 1 , mb: 1}} alignItems="center" spacing={3}>

              {
                (!confirmPayment)&&
                <>

                  <Stack direction="row" sx={{ mb: 1}} alignItems="center" spacing={2}>
                    <TextField  label="Gold Amount" size='small' onChange={handleUpgradeAmount}
                      value={upgradeAmount}
                      name='name' variant="outlined" fullWidth
                      type="number"
                      InputProps={{
                        startAdornment: (
                        <InputAdornment position="start">
                          <TollIcon />
                        </InputAdornment>
                        ),
                        inputProps: {
                          autoComplete: 'off',
                          maxLength: 10,
                          step: "1", // Increment by 0.01 for decimal input
                          min: "0", // Set minimum value
                          max: "99999.99", // Set maximum value to control input range
                          pattern: "^[0-9]*\\.?[0-9]{0,2}$", // Restrict to 2 decimals
                        },
                      }}
                    />

                    <Button variant="contained" onClick={(e)=>upgradeGoldBox()} >
                        Upgrade
                    </Button>
                    </Stack>

                    <Button variant="contained" onClick={(e)=>closeModal()} >
                          Cancel
                      </Button>
               
                </>
              }

              {
                (confirmPayment && !upgradeTxnHash)&&
                <>
                    <Stack direction="column" sx={{ mb: 1}} alignItems="center" spacing={2}>
                      <Typography  variant="h4" component="h4" textAlign={'center'} color={'text.hint'}>
                        Upgrading gold box with
                      </Typography>

                      <Stack direction="row"  alignItems="center" spacing={6}>
                        <Typography  variant="h3" component="h3" textAlign={'center'} color={'text.tertiary'}>
                        {`${upgradeAmount} ${joinCCY}`}
                      </Typography>

                      </Stack>  
                    </Stack>           
                </>
              }

            </Stack>



            
              

              {
                (confirmPayment && !upgradeTxnHash)&&
                <>
                    <Stack direction="row" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>        
                      <Button variant="contained" onClick={(e)=>confirm()} >
                          Proceed to Pay !
                      </Button>    
            
                      <Button variant="contained" onClick={(e)=>closeModal()} >
                          Cancel
                      </Button>
                      </Stack>
                </>
              }







              {
                (upgradeTxnHash)&&
                <>
                      
                      <Stack direction="column"  alignItems="center" spacing={2}>
                        <Typography  variant="h3" component="h3" textAlign={'center'} color={'text.tertiary'}>
                        {`Gold box is successfully upgraded with ${upgradeAmount} ${joinCCY}`}
                        </Typography>

                        <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                              Txn Hash: <a dangerouslySetInnerHTML={{ __html: constructTxnLink(upgradeTxnHash) }}/>
                        </Typography>

                        <Grid item xs={12} sm={12} md={12} >

                          <Feature title={`Gold Box New Value: `}  
                                value={gbxDetail?.upgrade_value} 
                                copyContent={gbxDetail?.upgrade_value}
                                icon={<TokenIcon sx={{color: 'yellow !important',}}/>}/>

                          </Grid>

                          <Grid item xs={12} sm={12} md={12} >

                          <Feature title={`New Reward Capacity: `}  
                                value={gbxDetail?.reward_capacity} 
                                copyContent={gbxDetail?.reward_capacity}
                                icon={<TokenIcon sx={{color: 'yellow !important',}}/>}/>

                          </Grid>

                          <Button variant="contained" onClick={(e)=>closeModal()} >
                              Close
                          </Button>

                      </Stack>  
            
                </>
              }
            

          </Stack>
          </WaitingOverlay>
          </Box>

        </Fade>

      </Modal>

      </>

  );
}


function Feature({ title,value,copyContent, icon, addSX, ...props }) {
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
						color: (theme) => theme.palette.secondary.light,
					},
				},
				...addSX,
			}}
			{...props}
		>

      {icon}
			
			<Typography variant="subtitle1" color={'yellow'} >
				{title}
			</Typography>
      		<Typography variant="h4" color={'yellow'}>
				{value}
			</Typography>


		</Stack>
	);
}
