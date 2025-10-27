import React, {useRef, useState, useEffect} from 'react';
import {  ArrowsFullscreen ,  HandThumbsUpFill, HandThumbsDownFill, CreditCard, XSquareFill} from 'react-bootstrap-icons'
import {useSelector} from 'react-redux'

import { Modal , Button } from  'react-bootstrap';
import MessageDisplay from '../common/messagedisplay.jsx';
import WalletConnect from './walletconnect.jsx';

const compName='WalletConnectModal';
const WalletConnectModal = (props) => {

 
  const pageName='Wallet Connection Details'


  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const clearMessage = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };
 
  const closeModal = () => {
    props.closeFunction();
    clearMessage();    
  };


  return (
    <>
        {console.log(compName+': Rendering : ')}

        <div className="container-fluid pt-3 mb-3">
        <Modal show={true} onHide={closeModal}>
                <Modal.Header >
                  <Modal.Title>{pageName}</Modal.Title>
                  <XSquareFill className='windowicon' onClick={closeModal}/>
                </Modal.Header>
                <MessageDisplay errorMessage={errorMessage} successMessage={successMessage}/>

                <Modal.Body>
                    <WalletConnect/>
                </Modal.Body>

                <Modal.Footer>


                  { 

                  <div>
                  
                  </div>
  
                  }

                </Modal.Footer>

              </Modal>

      </div>
          
        
    </>
  );
}

export default WalletConnectModal;
