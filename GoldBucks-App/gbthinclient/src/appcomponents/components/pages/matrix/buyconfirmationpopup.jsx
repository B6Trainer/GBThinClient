import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import { Grid, LinearProgress, Stack } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Fade from '@mui/material/Fade';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import MatrixAPI from '../../api/matrixapi';
import ToastDisplay from '../../common/toastdisplay';
import { matrixTopUpLevel_DDOptions } from '../../signalsroom/matrix/matrixconfig';
import { ERROR_TOAST, SUCCESS_TOAST } from '../../utils/constants';
import WalletDetails from '../wallet/walletdetails';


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

const compName='BuyConfirmationPopup: ';
export default function BuyConfirmationPopup(props) {

  const userInfo = useSelector(state => state.userReducer.userSD)
  
  const userAcc=userInfo?.user_acc;
  const sponsorNodeid=(props?.sponsorNodeid)?props.sponsorNodeid:userAcc?.sponsor_node_id;

  const message = props.message;

  const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
  
	
	const displayToastMessage = (variant, message) => {
	  setVariant(variant);
	  setToastMessage(message);
	  setToggleMessage(!toggleMessage);
	};

  const desc = props.desc;
  const slotLevel=props.callBackContent;
  const purchasevalue=matrixTopUpLevel_DDOptions.find(option => option.code === slotLevel.toString())?.displayValue;
  const handleClose=props.closePopup;
  const sponsorMessage=(slotLevel == '1')?'The sponsor id of the new Node will be ':'Sponsor id for this node is ';

  const [joinCCY, setJoinCCY] = useState(undefined);


  const closeModal = () => {          
        
    handleClose('NO',slotLevel)
    
  }

  const confirm = () => {          
    
    if(joinCCY ){
        handleClose(joinCCY,slotLevel)
    }else{
        alert('Invalid Currency selection, Please refresh the screen');
    }

  }
  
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
                {message}
            </Typography>


            {
                desc && 
                <Typography id="transition-modal-description" sx={{ mt: 2 }} variant="h5" component="h5" color={'white'}>
                {desc}
              </Typography>
            }
            {
                sponsorNodeid && 
                <Typography id="transition-modal-description" sx={{ mt: 2 , mb: 2}} color={'white'}>
                {`${sponsorMessage} ${sponsorNodeid}`}
              </Typography>
            }

          <Grid item xs={12} sm={12} md={12} alignContent={'center'}>              
						<WalletDetails walletAddress={userAcc?.primary_wallet} displayToastMessage={displayToastMessage} simplebalance={true}/>	
					</Grid>

            <br/>  
            <Stack direction="row" sx={{ mt: 2 , mb: 1}} alignItems="center" spacing={3}>

              {
                (!joinCCY)&&
                <>
                  <Button variant="contained" onClick={(e)=>setJoinCCY('USDT')} >
                      Buy With USDT
                  </Button>

                  <Button variant="contained" onClick={(e)=>setJoinCCY('GBUSD')} >
                      Buy With GB USD
                  </Button>                
                </>
              }

              {
                (joinCCY)&&
                <>
                    <Stack direction="column" sx={{ mb: 1}} alignItems="center" spacing={2}>
                      <Typography  variant="h4" component="h4" textAlign={'center'} color={'text.hint'}>
                        You are buying
                      </Typography>

                      <Stack direction="row"  alignItems="center" spacing={6}>
                        <Typography  variant="h3" component="h3" textAlign={'center'} color={'text.tertiary'}>
                        {purchasevalue}
                      </Typography>
                      <Typography  variant="h3" component="h3" textAlign={'center'} color={'text.tertiary'}>
                        with {joinCCY}
                      </Typography>
                      </Stack>  
                    </Stack>


            
                </>
              }
              </Stack>



            
              <Stack direction="row" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>

              {
                (joinCCY)&&
                <>
                      
                      <Button variant="contained" onClick={(e)=>confirm()} >
                          Proceed to Pay !
                      </Button>    
            
                </>
              }


                <Button variant="contained" onClick={(e)=>closeModal('NO')} >
                    Cancel
                </Button>

              </Stack>
            

          </Stack>
          </WaitingOverlay>
          </Box>

        </Fade>

      </Modal>

      </>

  );
}
