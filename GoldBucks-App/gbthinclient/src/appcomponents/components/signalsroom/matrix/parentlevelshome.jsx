import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import NodeSelection from './nodeselection.jsx';
import ParentLevelsList from './ParentLevelsList.jsx';

const compName='ParentLevelsHome';
const ParentLevelsHome = () => {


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

  const pageName='Team Level';

  return (
    <>

        <PageHeaderSection PageName={pageName}/>

        <NodeSelection OnOptionSelect={onDDChangeEvent}/>        
            
        <ParentLevelsList ParentNodeId={selectedNode}/>

    </>
  );
};

export default ParentLevelsHome;
