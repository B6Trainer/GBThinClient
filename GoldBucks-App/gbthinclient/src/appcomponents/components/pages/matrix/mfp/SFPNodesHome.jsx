import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';

import SFPNodesList from './SFPNodesList.jsx';

const compName='SFPNodesHome';
const SFPNodesHome = () => {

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

  const pageName='SFP Nodes';

  return (
    <>

        <PageHeaderSection PageName={pageName}/>          
            
        <SFPNodesList FPNodeId={fpNodeid}/>

    </>
  );
};

export default SFPNodesHome;
