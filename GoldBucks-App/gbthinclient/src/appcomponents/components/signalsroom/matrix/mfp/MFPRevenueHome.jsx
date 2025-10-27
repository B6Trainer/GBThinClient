import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import ComNodesList from '../sfp/ComNodesList';
import SFPNodeSelection from './sfpnodeselection';
import MFPRevenueHistory from './MFPRevenueHistory';


const compName='MFPRevenueHome';
const MFPRevenueHome = () => {

  const userInfo = useSelector(state => state.userReducer.userSD);    
  const userAcc=userInfo?.user_acc;
  const fpNodeid=userAcc?.fp_node_id;
    
  var [selectedNode, setSelectedNode] = useState();  


  useEffect(() => {    
    
    console.log(compName+": Use effect[selectedNode] initialising");    

  }, [selectedNode]);

  const onDDChangeEvent = (code,value,displayValue,name,id) => {    
    setSelectedNode( code); 
    selectedNode=code;
  };

  const pageName='FP Revenue History';

  return (
    <>

        <PageHeaderSection PageName={pageName}/>          
        <SFPNodeSelection FPNodeId={fpNodeid} OnOptionSelect={onDDChangeEvent}/>
            
        <MFPRevenueHistory FPNodeId={selectedNode}/>

    </>
  );
};

export default MFPRevenueHome;
