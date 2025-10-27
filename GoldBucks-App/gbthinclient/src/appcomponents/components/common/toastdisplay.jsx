import React, { useRef,useState,useEffect } from 'react';

import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { ERROR_TOAST, SUCCESS_TOAST, WARNING_TOAST } from '../utils/constants';

const compName='ToastDisplay';
const ToastDisplay = (props) => {

  
    const [open, setOpen] = React.useState(false);    
    var toggleMessage=props.toggleMessage;
    var toastMessage=props.toastMessage;
    var variant=props.variant;
    var toastType = props.toastType;

    var color = 'black';

    if(ERROR_TOAST === variant){
      color ='red';
    }else if(SUCCESS_TOAST === variant){
      color ='green'
    }else if(WARNING_TOAST === variant){
      color ='brown'
    }

    //console.log(compName+`: Loading [toastMessage: ${toastMessage},  toggleMessage: ${[toggleMessage]}] initialising..`);

    const handleClick = () => {
      setOpen(true);
    };
  
    const handleClose = () => {  
      setOpen(false);

    };

     useEffect(() => {

      //console.log(compName+`: Use effect[toastMessage: ${toastMessage},  toggleMessage: ${[toggleMessage]}] initialising..`);
        
      if( !(toastMessage == null || toastMessage == undefined || toastMessage== '')){
        setOpen(true);
      }


     }, [toastMessage,toggleMessage])
 
  
  return (
    <>

        {
          toastMessage &&

            <>
                {
                  (toastType && toastType ==='FLAT')?
                  (<>  
                      {                
                      (open) &&
                              <Alert
                                onClose={handleClose}
                                severity={variant}
                                variant="filled"
                                sx={{ width: '100%' ,color: color}}
                              >
                                <span dangerouslySetInnerHTML={{ __html: toastMessage }}/>

                              </Alert>
                      }
                  
                  </>)
                  :
                  (<>

                      <Snackbar open={open} autoHideDuration={6000}  
                            key={'top' + 'center'}
                            anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                            >
                        
                            <Alert
                              onClose={handleClose}
                              severity={variant}
                              variant="outlined"
                              sx={{ width: '100%' ,color: color}}
                            >
                              <span dangerouslySetInnerHTML={{ __html: toastMessage }}/>

                            </Alert>
                      </Snackbar>


                  </>)

                }


            
            </>
            
        }

    </>
  );
};

export default ToastDisplay;
