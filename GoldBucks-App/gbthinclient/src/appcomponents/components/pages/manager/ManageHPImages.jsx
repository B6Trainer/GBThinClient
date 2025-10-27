import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import { Alert, Box, Button, Card, Stack, Typography } from '@mui/material';



import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import PageHeaderSection from '@/appcomponents/components/pages/pageheadersection';
import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import { Add } from '@mui/icons-material';
import RefreshIcon from '@mui/icons-material/Refresh';
import ManagerAPI from '../../api/mangerapi';
import AddGoldRatePopup from './addgoldratepopup';
import AddHPimagePopup from './addhpimagepopup';


const compName='ManageHPImages';
const ManageHPImages = (props) => {

  const pageName="Home Page Images Management";
  const userInfo = useSelector(state => state.userReducer.userSD);

  const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
  const displayToastMessage = (variant, message) => {
		if(variant == null){
			setVariant(null);
			setToastMessage('');
		}else{
			setVariant(variant);
			setToastMessage(message);
		}		
		setToggleMessage(!toggleMessage);
	};

  const clearMessage = () => {
	  displayToastMessage(null,null);	  
	};
  
  const [openAddImageModal, setOpenAddImageModal] = useState(false); 
  const {fetchHPImages,addHPImages,pauseHPImages,deleteHPImages} = ManagerAPI();

  
  const [fetchStatus, setFetchStatus] = useState(false);
  const [loading, setLoading] = useState(false);
   
 

const [images, setImages] = useState([]);

const fetchImages = async () => {
  try {
    const requestBody = { user_ip: 'NA' };
    const responsedata = await fetchHPImages(requestBody);

    if (responsedata.responseCode === SUCCESS_CODE) {
            
        const images = responsedata.respObject.image_list; 
        setImages(images);
        setFetchStatus(true);         
      
        console.log(`${compName} Success on fetch home page images.`);
    } else {
      setFetchStatus(false);  
      console.log(`${compName} Failed: ${responsedata.responseMessage}`);
    }
  } catch (error) {
    setFetchStatus(false);  
    console.error(`${compName} Error fetching images:`, error);
  }
};
  
 
  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchImages();

  }, []);

  useEffect(() => {    
    
    console.log(compName+": Use effect[userInfo] initialising");    
    fetchImages();

  }, [userInfo]);

  useEffect(() => {        
    console.log(compName+": Use effect[images] initialising");    
  }, [images]);


  const reload = async () => {
    clearMessage(); 
    fetchImages();         
  };

  const openPopup = async () => {   		
    setOpenAddImageModal(true);
  }
  
  const closePopup = async (response) => {           		
    setOpenAddImageModal(false);		
    fetchImages();     
  }

  const deleteImage = async (fileName) => {           		
      try {
          const requestBody = { user_ip: 'NA' , email: userInfo.email, file_name: fileName };
          const responsedata = await deleteHPImages(requestBody);

          if (responsedata.responseCode === SUCCESS_CODE) {
                  
              const images = responsedata.respObject.image_list; 
              setImages(images);
              setFetchStatus(true);                    
            
              console.log(`${compName} Image deleted successfully.`);
          } else {
            setFetchStatus(false);  
            console.log(`${compName} Failed: ${responsedata.responseMessage}`);
          }
        } catch (error) {
          setFetchStatus(false);  
          console.error(`${compName} Error deleting image:`, error);
        }
 
  }
  
  
  
  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,images?.length)}

        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
        <PageHeaderSection PageName={pageName}/>

        <Stack my={5} direction={{ xs: 'row', sm: 'row' }}
            spacing={1} alignItems="center" justifyContent="space-between">

                    <Stack direction="row" alignItems="center" spacing={2}>                    
                        
                        <Button variant="contained" onClick={() => openPopup()} startIcon={<Add/>}>
													Add New Image
												</Button>
                        <Button variant="contained" onClick={reload} startIcon={<RefreshIcon />}>
                                Refresh
                        </Button>
                    </Stack>                   

        </Stack>
        {
          (fetchStatus)?(
            <>
                <WaitingOverlay loading={loading}>
                <Stack direction="column" alignItems="left" spacing={2} >     
                  <Typography id="transition-modal-title" variant="h3" component="h3" >
                      {`Home Page Images (${images.length})`}
                  </Typography>

                  <Box 
                  				width="100%"							
                          borderRadius={5}
                          display="grid"
                          justifyContent="center"
                          alignItems="center"
                          component={Card}
                          
                  >
                    {
                      (images  && images.length > 0)?
                      (
                        <>

                        <ImageList images={images} onDelete={deleteImage} />
                       

                       
                        </>
                      )
                      :
                      (
                        <>
                            <Typography variant="h5" fontWeight="bold" color="brown">
                            {`Images not available to display`}
                            </Typography>
                        </>
                      )


                    }

                      
                  </Box>
                  
                  </Stack>    
                </WaitingOverlay>
                
            </>
          ):(
            <>
                <Alert severity="info">		
                      No Images available to be displayed
                </Alert>  
            </>
          )
      }


            {/* Add Image  modal */}
            {openAddImageModal && <AddHPimagePopup closePopup={closePopup}                                                 
                        displayToastMessage={displayToastMessage}											
                        desc={`Add new Home Page Image`}
                        />}
       

    </>
  );
}

function ImageList({ images, onDelete }) {
  return (
    <Stack direction="column" spacing={2} marginBottom={2}>
      {images.map((img, idx) => (
        <div
          key={idx}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          {/* Thumbnail */}
          <img
            src={`data:image/png;base64,${img.data}`}
            alt={img.name}
            style={{
              width: 80,
              height: 80,
              objectFit: "cover",
              borderRadius: 8,
              border: "1px solid #ddd",
            }}
          />

          {/* File Info */}
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 500 }}>{img.name}</div>
            <div style={{ fontSize: 12, color: "#666" }}>
              {(img.size / 1024).toFixed(1)} KB
            </div>
          </div>

          {/* Delete Button */}
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={() => onDelete(img.name)}
          >
            Delete
          </Button>
        </div>
      ))}
    </Stack>
  );
}



export default ManageHPImages;
