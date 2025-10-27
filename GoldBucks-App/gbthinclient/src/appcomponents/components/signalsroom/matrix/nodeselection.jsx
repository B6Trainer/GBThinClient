import { useState ,useEffect} from 'react';
import { useSelector } from 'react-redux';


import InputDrawDown from '@/utils/elements/InputDrawDown.jsx';

import { Alert, AlertTitle, Stack, Typography } from '@mui/material';

const compName='NodeSelection';
const NodeSelection = (props) => {


  const matrixInfo = useSelector(state => state.userReducer.matrixInfoSD);
  const userInfo = useSelector(state => state.userReducer.userSD)
  const userAcc=userInfo?.user_acc;
  
  
  const primaryNodeid=(userAcc?.primary_node_id)?userAcc?.primary_node_id.toString():undefined;
  const passedinNode=(props?.viewNode)?props?.viewNode.toString():undefined;
  const defaultSelectedNode=(passedinNode)?passedinNode:primaryNodeid;

  var [selectedNode, setSelectedNode] = useState(defaultSelectedNode);  
 

  var nodesArray = null;
  if(matrixInfo){
     nodesArray = matrixInfo.map(item => ({
      code: item.id.toString(), 
      displayValue: `${item.node_id}`
    }));
  }

  
  const onDDChangeEvent = (code,value,displayValue,name,id) => {    
    console.log(userAcc);
    setSelectedNode( code); 
    selectedNode=code;
    if(props.OnOptionSelect){
      props.OnOptionSelect(code,value,displayValue,name,id);
    }
    
  };

  useEffect(() => {    
    
    console.log(compName+": Use effect[selectedNode] initialising ",userAcc);    
    if(defaultSelectedNode){
      setSelectedNode( defaultSelectedNode); 
      if(props.OnOptionSelect){       
        props.OnOptionSelect(defaultSelectedNode,defaultSelectedNode);
      }
    }


  }, [userAcc]);
 
  return (
        <>
       
                <Stack direction={{ xs: 'column', sm: 'row' }} paddingBottom={2}
                   alignItems="center" justifyContent="space-between">

                    <Stack direction="row" alignItems="center" spacing={1}>
                      

                        {
                          (nodesArray && nodesArray.length >0 ) &&

                          <>
                            <Typography textAlign="right" fontWeight="400"  color={'text.headers'}>
                                Select Node: 
                            </Typography>

                            <InputDrawDown width={200} id={'node_id'} DrawDownList={nodesArray} 
                                      OnOptionSelect={onDDChangeEvent} 
                                      DefaultValue={selectedNode} />  
                          
                          </>



                        }
                                                {
                          (!nodesArray || nodesArray.length == 0 ) &&
                          <Alert severity="warning">		
                          {/* ["error","info","success","warning"]*/}
                            <AlertTitle>                            
                              You have no nodes under your account.                             
                            </AlertTitle>
                              <div>
                               Create your Node from Node section.
                              </div>
                              
                          </Alert>  

                        }


                    </Stack>

                  {
                    (selectedNode)?
                    (
                      <>
                          {/* <Typography textAlign="center" >
                              You have selected : {nodesArray?.find(option => option.code === selectedNode)?.displayValue}
                          </Typography> */}
                          <Alert severity="info">		                             
                              
                              You have selected : {nodesArray?.find(option => option.code === selectedNode)?.displayValue}
                              
                              
                          </Alert>  

                      </>
                    ):
                    (
                      <>
                          <Typography
                            fontSize="15px" textAlign="center"fontWeight="200" borderBottom={0} borderColor="secondary.main">
                            * Select a Node to view the details
                          </Typography>
                      </>
                    )

                    
                  }
   

                </Stack>

    </>

  );
};

export default NodeSelection;
