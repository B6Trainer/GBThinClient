import React, {useRef, useState, useEffect,forwardRef} from 'react';
import {  ArrowsFullscreen ,  HandThumbsUpFill, HandThumbsDownFill, CreditCard, XSquareFill} from 'react-bootstrap-icons'
import {useSelector} from 'react-redux'

import ToastDisplay from '@appcomponents/common/toastdisplay.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';



import Slide from '@mui/material/Slide';
import Collapse from '@mui/material/Collapse';
import Fade from '@mui/material/Fade';
import Zoom from '@mui/material/Zoom';
import Grid from '@mui/material/Grid';
import CardHeader from '@basecomponents/cardHeader';
import Modal from '@basecomponents/modal';
import TextField from '@mui/material/TextField';



const compName='Basemodal';
const Basemodal = (props) => {

  const ModalTitle =props.modalTitle;
  const ModalContent =props.modalContent;

  const [modelUpdated, setModelUpdated] = useState(false);  
  
  const [toggleMessage, setToggleMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [variant, setVariant] = useState('');


  
  const displayToastMessage = (variant, message) => {
    if(!variant || variant== null ){
      setVariant(variant);
      setToastMessage(message);
    }else{
      setVariant(variant);
      setToastMessage(message);
    }

    setToggleMessage(!toggleMessage);
  };

 
  useEffect(() => {        

    console.log(`${compName}: Use effect[] initialising`);     

  }, []);
 

  const closeModal = () => {
    displayToastMessage(null,null); 
    props.closeFunction(modelUpdated);
   
  };


  return (
    <>
        {console.log(compName+': Rendering : ')}

        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
        <BuildModal modalTitle={ModalTitle} modalContent={ModalContent} 
                     closeModal={closeModal} displayToastMessage={displayToastMessage}

        />
    </>
  );
}



function BuildModal(props) {

  const ModalTitle =props.modalTitle;
  const ModalContent =props.modalContent;
  const closeModal =props.closeModal;

  const [isBasicModal, setIsBasicModal] = useState(true);
	const [type, setType] = useState('underline');
	const [maxWidth, setMaxWidth] = useState('xs');
	const [padding, setPadding] = useState('false');
	const [transition, setTransition] = useState('fade');

  const SlideTransition = forwardRef((props, ref) => <Slide direction="up" ref={ref} {...props} />);
  const CollapseTransition = forwardRef((props, ref) => <Collapse orientation="vertical" ref={ref} {...props} />);
  const FadeTransition = forwardRef((props, ref) => <Fade ref={ref} {...props} />);
  const ZoomTransition = forwardRef((props, ref) => <Zoom ref={ref} {...props} />);

	const openModal = () => {
		setIsBasicModal(true);
	};

  const TRANSITIONS = {
    slide: SlideTransition,
    collapse: CollapseTransition,
    fade: FadeTransition,
    zoom: ZoomTransition,
  };

  return (
    <>

        <Modal
          type={type}
          openModal={isBasicModal}
          maxWidth={maxWidth}
          padding={padding === 'true'}
          fnCloseModal={closeModal}
          title={ModalTitle}
          TransitionComponent={TRANSITIONS?.[transition] || FadeTransition}
        >
          {
            ModalContent
          }
				
			  </Modal>
         
        
    </>
  );

}


export default Basemodal;
