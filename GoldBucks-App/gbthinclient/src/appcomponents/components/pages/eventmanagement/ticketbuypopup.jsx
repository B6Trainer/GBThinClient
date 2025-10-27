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
import ToastDisplay from '../../common/toastdisplay';
import { matrixTopUpLevel_DDOptions } from '../../signalsroom/matrix/matrixconfig';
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

const compName='TicketBuyPopup: ';
export default function TicketBuyPopup(props) {

  const userInfo = useSelector(state => state.userReducer.userSD)
  
  const userAcc=userInfo?.user_acc;

  const message = props.message;
	
	const displayToastMessage = props.displayToastMessage;
  const desc = props.desc;  
  const purchasevalue=props?.purchasevalue || 0;
  const handleClose=props.closePopup;
  const payingAmount=props.payingAmount;

  const [paymentCCY, setPaymentCCY] = useState(undefined);


  const closeModal = () => {                  
    handleClose('NO');    
  }

  const confirm = () => {          
    
    if(paymentCCY ){
        handleClose(paymentCCY);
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
                payingAmount && 
                <Typography id="transition-modal-description" sx={{ mt: 2 }} variant="h5" component="h5" color={'white'}>
                {`Total cost: ${payingAmount} GBUSD/USDT`}
              </Typography>
            }


          <Grid item xs={12} sm={12} md={12} alignContent={'center'}>              
						<WalletDetails walletAddress={userAcc?.primary_wallet} displayToastMessage={displayToastMessage} simplebalance={true}/>	
					</Grid>

            <br/>  
            <Stack direction="row" sx={{ mt: 2 , mb: 1}} alignItems="center" spacing={3}>

              {
                (!paymentCCY)&&
                <>
                  <Button variant="contained" onClick={(e)=>setPaymentCCY('USDT')} >
                      Pay with USDT
                  </Button>

                  <Button variant="contained" onClick={(e)=>setPaymentCCY('GBUSD')} >
                      Pay with GB-USD
                  </Button>                
                </>
              }

              {
                (paymentCCY)&&
                <>
                    <Stack direction="column" sx={{ mb: 1}} alignItems="center" spacing={2}>
                      <Typography  variant="h4" component="h4" textAlign={'center'} color={'text.hint'}>
                        You are paying
                      </Typography>

                      <Stack direction="row"  alignItems="center" spacing={6}>
                        <Typography  variant="h3" component="h3" textAlign={'center'} color={'text.tertiary'}>
                        {purchasevalue} {paymentCCY}
                      </Typography>

                      </Stack>  
                    </Stack>


            
                </>
              }
              </Stack>



            
              <Stack direction="row" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>

              {
                (paymentCCY)&&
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
