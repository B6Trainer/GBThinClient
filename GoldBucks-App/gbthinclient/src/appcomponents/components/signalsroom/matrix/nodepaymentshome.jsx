import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';


import MatrixAPI from '../../api/matrixapi.jsx';
import { SUCCESS_CODE } from '../../utils/errorcodes.jsx';
import PaymentsList from './paymentslist.jsx';

import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import NodeSelection from './nodeselection.jsx';

const compName='NodePaymentsHome';
const NodePaymentsHome = () => {


  const matrixInfo = useSelector(state => state.userReducer.matrixInfoSD);
  const userInfo = useSelector(state => state.userReducer.userSD);

  var [selectedNode, setSelectedNode] = useState();  
  const {getMyPayment,getNode,getNodePayment} = MatrixAPI();
  const [paymentList, setPaymentList] = useState({ });

  var nodesArray = null;
  if(matrixInfo){
     nodesArray = matrixInfo.map(item => ({
      code: item.id.toString(), 
      displayValue: item.name 
    }));
  }

  
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const clearMessage = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };


  const fetchData = async () => {

    if(userInfo?.email !=null){

        
        const responsedata = await getNodePayment({ 
                                            email:userInfo?.email,
                                            node_id:selectedNode                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setPaymentList( responsedata.respObject.payments_list);   
          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
          setErrorMessage("Unable to fetch Payment details.");
        console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }

        
  

    }else{
        
        setErrorMessage("Unable to fetch details. User not logged in");
        console.error(`${compName}: Unable to fetch details. User not logged in `);
    }
   

  }

  useEffect(() => {    
    
    console.log(compName+": Use effect[selectedNode] initialising");    


  }, [selectedNode]);

  const onDDChangeEvent = (code,value,displayValue,name,id) => {    
    setSelectedNode( code); 
    selectedNode=code;
    fetchData();

  };

  const pageName='Node Payments';

  return (
    <>

        <PageHeaderSection PageName={pageName}/>

        <NodeSelection OnOptionSelect={onDDChangeEvent}/>        
            
        <PaymentsList paymentsList={paymentList}/>

    </>
  );
};

export default NodePaymentsHome;
