import { useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Checkbox, Grid, InputAdornment, LinearProgress, Stack, TextField } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Modal from '@mui/material/Modal';
import KeyIcon from '@mui/icons-material/Key';

import Typography from '@mui/material/Typography';
import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';

import InputDrawDown from '@/utils/elements/InputDrawDown';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import CurrencyBitcoinIcon from '@mui/icons-material/CurrencyBitcoin';
import ManagerAPI from '../../api/mangerapi';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 350,
  height: 450,

  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  
};

const compName='AddGoldRatePopup';
export default function AddGoldRatePopup(props) {

  const userInfo = useSelector(state => state.userReducer.userSD)
  const displayToastMessage=props.displayToastMessage;
    
  let title = 'Add Gold Rate';  
  let desc = 'Ensure Ounce rate is added';
    
  const handleClose=props.closePopup;

  
  const {addGoldRate} = ManagerAPI();

	const [loading, setLoading] = useState(false);
  
  const [modified, setModified] = useState(false);
  const [forcedRate, setForcedRate] = useState(false);
  const [gramRate, setGramRate] = useState(false);
	const [goldRate, setGoldRate] = useState(0);
	
  const [txnHash, setTxnHash] = useState();
  
  const handleForcedRateToggle = () => {
    setForcedRate((prev) => !prev); // Toggle the value
  };
  const handleIsGramRateToggle = () => {
    setGramRate((prev) => !prev); // Toggle the value
  };

  const closeModal = () => {           
    setGoldRate(0);        
    setTxnHash(undefined);
    setGramRate(false);  
    setForcedRate(false);  
    handleClose(modified);
  }

  const reset = () => {           
    setGoldRate(0);        
    setLoading(false); 
    setGramRate(false);  
    setForcedRate(false);      
    setTxnHash(undefined);    
  }

  const handleGoldRateFieldChange = (e) => {
		const { name, value } = e.target;    
		setGoldRate(value)        
	};


  const addNewGoldRate = async () => {
    
    if(!validateRate()){
      return false;
    }

		setLoading(true);
    const goldRateData = {
			gold_rate: goldRate,
			forced_rate: forcedRate,
      is_gram_rate: gramRate
		};

		const requestBody = {
			email: userInfo?.email,
			gold_rate_data:goldRateData,			
		};
	
	  const responsedata = await addGoldRate( requestBody);
		let result=false;
		if( responsedata.responseCode === SUCCESS_CODE){          
			console.log(compName+": Request succesful.",responsedata);  
			     	

      setTxnHash("Success");
			setModified(true);

			displayToastMessage(SUCCESS_TOAST,"New Rate added! ");
			result= true;
		}else{
			console.error("New rate add request failed: " , responsedata);
			displayToastMessage(ERROR_TOAST,"New rate add request failed: "+responsedata.responseMessage);
			result= false;
		}

		setLoading(false);
		
		return result;
	};

  const validateRate = () => {

		if(!goldRate || goldRate <= 0){	
			displayToastMessage(ERROR_TOAST,"Gold Rate should be greater than zero ");
			return false;
		}

    return true;

  }


  return (

      <>     
			{console.log(compName+': Rendering : ')}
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

            <Box sx={style}  className='background-glossy' >
              
              <Stack direction="column" alignItems="center" justifyContent="space-between">
                <Typography id="transition-modal-title" variant="h3" component="h3" color={'white'}>
                    {title}
                </Typography>

                {loading &&  <LinearProgress color={'primary'} />}

                {
                    desc && 
                    <Typography variant="h5" id="transition-modal-description" sx={{ mt: 2 , mb: 2}} color={'white'}>
                    {desc}
                  </Typography>
                }

                <Stack direction="column" alignItems="center" justifyContent="space-between">

                  {

                    (txnHash)?
                    (
                      <>

                          <Stack direction="column" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>     

                            <Typography id="transition-modal-title" variant="h3" component="h3" color={'white'}>
                                {'New Gold Rate Added Successfully'}
                            </Typography>

                            <Typography id="transition-modal-title" variant="h4" component="h4" color={'white'}>
                              {`New Gold Rate: ${goldRate}`}
                            </Typography>
                          
                          </Stack>


                          <Stack direction="row" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>                 

                            <Button variant="contained" onClick={(e)=>reset(e)} >
                                Add new rate again
                            </Button>

                            <Button variant="contained" onClick={(e)=>closeModal()} >
                                Close
                            </Button>
                          </Stack>
                      
                      </>
                    )
                    :
                    (
                      <>
                          <WaitingOverlay loading={loading}>

                          <Stack direction="column" sx={{ mt: 2 , mb: 2}}  spacing={2} alignItems="center" justifyContent="space-between">

                            <Grid container direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                                

                            </Grid>
                  
                            <TextField  label="Gold Rate" size='small' onChange={handleGoldRateFieldChange}
                              value={goldRate}
                              name='rate' variant="outlined" fullWidth
                              type="number"
                              InputProps={{
                                startAdornment: (
                                <InputAdornment position="start">
                                  <CurrencyBitcoinIcon />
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

                            
   

                          </Stack>

                          <Stack direction="row" justifyContent="space-between">
                          <Typography variant="caption" component="label">
                              <Checkbox
                                color="primary"
                                name="forcedRate"
                                inputProps={{
                                  'aria-label': 'Forced Rate',
                                  id: 'forcedRate',
                                }}
                                checked={forcedRate} // Bind the state to the checkbox
                                onClick={handleForcedRateToggle} // Use the toggle handler
                              />
                              Forced Rate
                            </Typography>
                          

                            <Typography variant="caption" component="label">
                              <Checkbox
                                color="primary"
                                name="isGramRate"
                                inputProps={{
                                  'aria-label': 'Forced Rate',
                                  id: 'isGramRate',
                                }}
                                checked={gramRate} // Bind the state to the checkbox
                                onClick={handleIsGramRateToggle} // Use the toggle handler
                              />
                              Is Gram Rate?
                            </Typography>
                          </Stack>

                          <Stack direction="row" sx={{ mt: 2 , mb: 2}} alignItems="center" justifyContent="space-between" spacing={6}>

                              <Button variant="contained" onClick={(e)=>addNewGoldRate(e)} >
                                        {`Add Rate`}
                              </Button>
        
                              <Button variant="contained" onClick={(e)=>closeModal('NO')} >
                                  Cancel
                              </Button>

                          </Stack>

                          </WaitingOverlay>

                      </>
                    )

                  }


                </Stack>
               

              </Stack>
              
            </Box>

          </Fade>

        </Modal>

      </>
  );
}
