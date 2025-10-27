import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Modal from '@mui/material/Modal';



const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 350,
  height: 550,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const compName='HomePageOverlay: ';
export default function HomePageOverlay(props) {

  const closefunction = props.closefunction;
  
  const closeModal = () => {                  
    closefunction();    
  }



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
            {props.children}
          </Box>

        </Fade>

      </Modal>

      </>

  );
}
