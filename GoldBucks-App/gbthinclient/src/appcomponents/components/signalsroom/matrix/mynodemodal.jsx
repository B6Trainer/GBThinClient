import React, {useRef, useState, useEffect} from 'react';
import {  ArrowsFullscreen ,  HandThumbsUpFill, HandThumbsDownFill, CreditCard, XSquareFill} from 'react-bootstrap-icons'
import {useSelector} from 'react-redux'

import { Modal , Button } from  'react-bootstrap';
import MessageDisplay from '../../common/messagedisplay.jsx';

import { maskWalletAddress } from '../../web3/web3util.jsx';

const compName='MyNodeModal';
const MyNodeModal = (props) => {

  
  const userInfo = useSelector(state => state.userReducer.userSD);
  const selNode=props.selectedItem;
  const pageName='Node Details';


  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const clearMessage = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };


  const [formData, setFormData] = useState({ ...selNode });
  const saveFormData = ( name, value) => {
    console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;    
    saveFormData(name,value)        
  };

  const onDDChange = (event) => {
    var {value, id , name}= event;
    saveFormData( name,value); 
  };
  
  const onElementChange = (changedData) => {
    saveFormData(changedData.name,changedData.value); 
  };
  
    
  useEffect(() => {    
    console.log(compName+"Use effect[] initialising");      
  }, []);


 

  const closeModal = () => {
    props.closeFunction();
    clearMessage();    
  };


  return (
    <>
        {console.log(compName+': Rendering : ',selNode)}

        <div className="container-fluid pt-3 mb-3">
        <Modal show={true} onHide={closeModal}>
                <Modal.Header >
                  <Modal.Title>{pageName}</Modal.Title>
                  <XSquareFill className='windowicon' onClick={closeModal}/>
                </Modal.Header>
                <MessageDisplay errorMessage={errorMessage} successMessage={successMessage}/>

                <Modal.Body>
                <div className="form-row">
                  <div className="col-md-12">
                          <div className="form-group">
                              <label >Node Name <span> -(For your reference)</span> </label>
                              <input name='name' type="text" className="form-control p-4" placeholder="Enter any name" 
                               value={formData.name} required="required" readOnly/>
                          </div>
                      </div>
                      
                  </div>

                  <div className="form-row">
                      <div className="col-md-12">
                            <div className="form-group">
                              <label >Node Id </label>
                              <input name='id' type="text" className="form-control p-4" 
                               value={formData.id} required="required" readOnly/>
                          </div>
                      </div>                                        
                  </div>

                  <div className="form-row">
                      <div className="col-md-6">
                          <div className="form-group">
                              <label >Parent Id</label>
                              <input name='parent_node_id' type="text" className="form-control p-4" placeholder="Enter Wallet address" 
                              value={formData.parent_node_id} required="required"readOnly />
                          </div>
                      </div>
                      <div className="col-md-6">
                          <div className="form-group">
                          <label>
                              Sponsor id                                                 
                              </label>
                              <input name='sponsor_node_id' type="text" className="form-control p-4" placeholder="Enter the sponsor id" 
                               value={formData.sponsor_node_id} required="required" readOnly/>
                          </div>
                      </div>
                  </div>


                  <div className="form-row">
                      <div className="col-md-6">
                          <div className="form-group">
                              <label >Wallet Address </label>
                              <input name='node_wallet_address' type="text" className="form-control p-4" placeholder="Enter Wallet address" 
                               value={maskWalletAddress(formData.node_wallet_address)} required="required" readOnly/>
                          </div>
                      </div>

                      <div className="col-md-6">
                          <div className="form-group">
                          <label >Direct Matrix</label>
                              <input name='direct_matrix' type="text" className="form-control p-4" placeholder="Enter direct matrix" 
                                   value={formData.direct_matrix}  required="required" readOnly/>
                          </div>
                      </div>
                  </div>
                                    


                </Modal.Body>

                <Modal.Footer>


                  {
                        (formData?.status==='A')?(
                          <>
                          <span title='Active'>Status:</span>
                          <a  className="btn btn-primary">Node is Active</a> <HandThumbsUpFill color='Green' />
                          </>
                        ):(
                        <>
                        <span  title='Suspended'>Status:</span>
                        <a  className="btn btn-primary">Pay and Activate</a> <HandThumbsDownFill color='Orange'/>
                        </>
                        )
                  }       
                  { 

                  <div>
                    <label >The above fields are read only</label>
                  {/* <button className="btn btn-primary font-weight-semi-bold px-4" style={{height: '40px'}}
                      onClick={SaveDetails} type="submit">Save</button> */}
                  </div>
  
                  }

                </Modal.Footer>

              </Modal>

      </div>
          
        
    </>
  );
}

export default MyNodeModal;
