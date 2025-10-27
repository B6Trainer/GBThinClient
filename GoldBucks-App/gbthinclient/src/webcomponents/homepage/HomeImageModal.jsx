import GeneralAPI from "@/appcomponents/components/api/generalapi";
import { SUCCESS_CODE } from "@/appcomponents/components/utils/errorcodes";
import { Backdrop, Box, Fade, Modal } from "@mui/material";
import { useEffect, useState } from "react";

const compName='HomeImageModal: '
const HomeImageModal = ({ onClose }) => {
    const [imageSrc, setImageSrc] = useState("");
    
    const {getHomePageImage} = GeneralAPI();
    

      const fetchPublicData = async () => {
      
        const requestBody = {        
          user_ip:'NA' 
        };
    
        const responsedata = await getHomePageImage( requestBody);



        if( responsedata.responseCode === SUCCESS_CODE){
            
          if (responsedata.blob) {            
            const imageUrl = URL.createObjectURL(responsedata.blob);
            setImageSrc(imageUrl);
          } else {
              console.error("Unexpected response format:", responsedata);
          }

    
           console.log(compName+" Success on fetch home page image. ");
        
    
        }else{
          console.log(compName+" Success. " + responsedata.responseMessage);
        }
    
    
      }

    useEffect(() => {

      fetchPublicData();
        
    }, []);

    if (!imageSrc) return null;

    
    const style = {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: { xs: 280, sm: 350, md: 500, lg: 600 }, // Responsive width
      height: { xs: 320, sm: 400, md: 600, lg: 700 }, // Responsive height
      // bgcolor: "background.paper",
      border: "2px solid #0001",
      boxShadow: 12,
      p: 2,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
    };

    return (
      <>
      
      <Modal

          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          open={open}
          onClose={onClose}
          closeAfterTransition
          slots={{ backdrop: Backdrop }}
          slotProps={{
            backdrop: {
              timeout: 500,
            },
          }}
          >

          <Fade in={open}>

            <Box sx={style} >
              {imageSrc && (
                <img
                  src={imageSrc}
                  alt="Random"
                  style={{
                    maxWidth: "100%",  // Ensures the image does not exceed the modal width
                    maxHeight: "100%", // Ensures the image does not exceed the modal height
                    objectFit: "contain", // Keeps the image's aspect ratio intact
                  }}
                />
              )}
            </Box>            

          </Fade>

          </Modal>

      
      </>

    );
};

export default HomeImageModal;
