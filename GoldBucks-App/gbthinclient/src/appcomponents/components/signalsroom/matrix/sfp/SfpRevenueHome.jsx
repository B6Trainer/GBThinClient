import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';

import SFPRevenueHistory from './SFPRevenueHistory.jsx';

const compName='SFPComNodesHome';
const SFPRevenueHome = () => {

  const userInfo = useSelector(state => state.userReducer.userSD);    
  const userAcc=userInfo?.user_acc;
  const fpNodeid=userAcc?.fp_node_id;
  const matrixInfo = useSelector(state => state.userReducer.matrixInfoSD);
  
  var [selectedNode, setSelectedNode] = useState();  


  var nodesArray = null;
  if(matrixInfo){
     nodesArray = matrixInfo.map(item => ({
      code: item.id.toString(), 
      displayValue: item.name 
    }));
  }


  useEffect(() => {    
    
    console.log(compName+": Use effect[selectedNode] initialising");    

  }, [selectedNode]);

  const onDDChangeEvent = (code,value,displayValue,name,id) => {    
    setSelectedNode( code); 
    selectedNode=code;
  };

  const pageName='FP Community Nodes';

  return (
    <>

        <PageHeaderSection PageName={pageName}/>          
            
        <SFPRevenueHistory FPNodeId={fpNodeid}/>

    </>
  );
};

export default SFPRevenueHome;
