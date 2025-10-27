import * as React from 'react';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Divider, IconButton, Stack } from '@mui/material';
import QRCodeGenerator from '@/utils/helpers/QRCodeGenerator';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { copyToClipboard2 } from '../../utils/util';
import { maskWalletAddress } from '../../web3/web3util';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 375,
  height: 375,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function WalletQRCodeGenerator(props) {

  const walletAddress = props.walletAddress;   
  
  const handleClose=props.closePopup;

  const closeModal = () => {           
       
        handleClose();
    
  }

  return (
    <div>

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
          <Box sx={style}  className='background-glossy' alignContent={'center'} 
          >

          <Stack direction="column" alignItems="center" justifyContent="space-between">

            <QRCodeGenerator encodeValue={walletAddress} size={275} />

            <Divider/><br/>

            <IconButton size="small" title='Node Wallet Address' onClick={() => copyToClipboard2(walletAddress)}>
              <AccountBalanceWalletIcon fontSize='small' color="info"/>					
              <Typography textAlign="center" variant="h5" component="h6">
                {maskWalletAddress(walletAddress)} 				
              </Typography>						
          </IconButton>  


            </Stack>

          </Box>
        </Fade>
      </Modal>
    </div>
  );
}
