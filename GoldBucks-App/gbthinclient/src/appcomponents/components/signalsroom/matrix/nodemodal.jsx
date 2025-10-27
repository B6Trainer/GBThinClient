import React, {useRef, useState, useEffect} from 'react';
import {  ArrowsFullscreen ,  HandThumbsUpFill, HandThumbsDownFill, CreditCard, XSquareFill} from 'react-bootstrap-icons'
import {useSelector} from 'react-redux'

import { Modal , Button } from  'react-bootstrap';
import MessageDisplay from '../../common/messagedisplay.jsx';
import { SUCCESS_CODE } from '../../utils/errorcodes.jsx';
import { maskWalletAddress } from '../../web3/web3util.jsx';
import MatrixAPI from '../../api/matrixapi.jsx';

const compName='NodeModal';
const NodeModal = (props) => {

  
  const userInfo = useSelector(state => state.userReducer.userSD);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD)
  const selNode=props.selectedItem;
  const pageName='Node Details';
  const {getMyTree,getNode,createNode,getMyNodes} = MatrixAPI();

  const [nodeMappingList, setNodeMappingList] = useState({ });
  const [sponsorNode, setSponsorNode] = useState({ });


  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const clearMessage = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

  //const [selectedNode, setSelectedNode] = useState({ ...selNode });
  const [formData, setFormData] = useState({ });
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
    fetchData();   
  }, []);


  const fetchData = async () => {

    if(userInfo?.email !=null){

        if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){
            setErrorMessage('Please connect your wallet to access the Node details.');
            console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
            return;
        }
          const responsedata = await getNode({ 
                                                      email:userInfo?.email,
                                                      parent_node_id:selNode                                                      
                                                    });


        if( responsedata.responseCode === SUCCESS_CODE){
            setFormData( responsedata.respObject.node);   
            setNodeMappingList(responsedata.respObject.node_level_mapping_DTO_list);   
            setSponsorNode(responsedata.respObject.sponsor_node);          
            console.log(`${compName}: Success on Fetch details. `,responsedata.respObject.node);
        }
        else{
        console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }

    }else{
        
        setErrorMessage("Unable to fetch details.");
        console.error(`${compName}: Unable to fetch details. `);
    }
   

}
 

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

export default NodeModal;
