import { useState } from 'react';
import { useSelector } from 'react-redux';

import { Button, Card, CardHeader, Checkbox, Grid, InputAdornment, LinearProgress, Stack, TextField } from '@mui/material';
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
import FileUploadButton from '@/utils/elements/FileUploadButton';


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

const compName='AddHPimagePopup';
export default function AddHPimagePopup(props) {

  const userInfo = useSelector(state => state.userReducer.userSD)
  const displayToastMessage=props.displayToastMessage;
    
  let title = 'Add New HP Image';  
  let desc = 'Add one image at a time';
    
  const handleClose=props.closePopup;

  
  const {addHPImages} = ManagerAPI();

	const [loading, setLoading] = useState(false);
  const [reloadEvent, setReloadEvent] = useState(false);
  
	
  const closeModal = () => {           
    handleClose(reloadEvent);
  }

  

      const handleUpload = async (fileCategory,selectedFile) => {
  
         // const fileCategory=e.target.value;
          if (!selectedFile) {
              alert('Please select a file to upload.');
              return;
          }
  
          const formData = new FormData();
          formData.append('email', userInfo.email);
          formData.append('file', selectedFile);
          formData.append('document_type', fileCategory);
  
          try {
  
              const responsedata = await addHPImages( formData);
  
              if( responsedata.responseCode === SUCCESS_CODE){  
                  //setSuccessMessage(responsedata.responseMessage);    
                  displayToastMessage(SUCCESS_TOAST,responsedata.responseMessage);   
                  setReloadEvent(true);
                  console.log(compName+": File Upload request completed.");  
              }else{
                  displayToastMessage(ERROR_TOAST,"Error uploading file. " + responsedata.responseMessage);                
              }
              
              
          } catch (error) {
              console.error('Error uploading file:', error);           
              displayToastMessage(ERROR_TOAST,'Error uploading file. Please try again.');      
          }
      };
  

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


                <Card type="section">
                  <CardHeader title="Upload Documents" />
                  <Stack spacing={3}>
                    <ImageUpload title={"Select File : "} subtitle={"Upload File: "} value={'HPI'} handleUpload={handleUpload}/>                    
                    
                  </Stack>
                </Card>
               

              </Stack>
              
            </Box>

          </Fade>

        </Modal>

      </>
  );
}

const acceptedFileFormat='.pdf,.jpg';
function ImageUpload({ title, subtitle, value ,handleUpload}) {

   
	return (
		<Stack direction="row" justifyContent="space-between">
			<div>
				<Typography variant="h6" gutterBottom>
					{title}
				</Typography>
				<Typography variant="body2" color="textSecondary">
					{subtitle}
				</Typography>
			</div>
			
            <FileUploadButton  UploadFile={handleUpload} ButtonName={value} acceptedFileFormat={acceptedFileFormat}/>
 
		</Stack>
	);
}