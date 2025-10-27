import * as React from 'react';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Stack } from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 350,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function ConfirmationPopup(props) {

  const message = props.message;  
  const desc = props.desc;
  const callBackContent=props.callBackContent;
  const handleClose=props.closePopup;

  const closeModal = (response) => {           
    
    if(response ){
        handleClose(response,callBackContent)
    }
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
          <Box sx={style}   className='background-glossy' >

            
          <Stack direction="column" alignItems="center" justifyContent="space-between">
            <Typography id="transition-modal-title" variant="h3" component="h3" color={'white'}>
                {message}
            </Typography>

            {
                desc && 
                <Typography variant="h5" id="transition-modal-description" sx={{ mt: 2 , mb: 2}} color={'white'}>
                {desc}
              </Typography>
            }


            <Stack direction="row" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>

                <Button variant="contained" onClick={(e)=>closeModal('YES')} >
                    Yes
                </Button>

                <Button variant="contained" onClick={(e)=>closeModal('NO')} >
                    No
                </Button>
            </Stack>



          </Stack>
           
          </Box>
        </Fade>
      </Modal>
    </div>
  );
}
