import { useState ,useEffect} from 'react';
import { useSelector } from 'react-redux';


import InputDrawDown from '@/utils/elements/InputDrawDown.jsx';

import { Alert, AlertTitle, Stack, Typography } from '@mui/material';
import MatrixFPAPI from '@/appcomponents/components/api/matrixafpapi';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';

const compName='SFPNodeSelection';
const SFPNodeSelection = (props) => {


  
  const userInfo = useSelector(state => state.userReducer.userSD);
  const userAcc=userInfo?.user_acc;
  
  const {getSFPNodes} = MatrixFPAPI();
  
  const [dataList, setDataList] = useState({ });
  const [fetchStatus, setFetchStatus] = useState(false);
  
  
  const fpNodeId=(userAcc?.fp_node_id)?userAcc?.fp_node_id.toString():undefined;
  const passedinNode=(props?.viewNode)?props?.viewNode.toString():undefined;
  const defaultSelectedNode=(passedinNode)?passedinNode:fpNodeId;

  var [selectedNode, setSelectedNode] = useState(defaultSelectedNode);  
  var [nodesArray, setNodesArray] = useState();  

  
  // if(fpNodesSD){
  //    nodesArray = fpNodesSD.map(item => ({
  //     code: item.id.toString(), 
  //     displayValue: `${item.node_id}`
  //   }));
  // }


  const fetchData = async () => {

    if(!fpNodeId){
      console.error(`${compName}: Unable to fetch details. FP id is invalid ` +fpNodeId);
      return;
    }

    const responsedata = await getSFPNodes({                                             
                                              fp_id:userAcc?.fp_node_id,
                                              email: userInfo?.email                                                      
                                              });


    if( responsedata.responseCode === SUCCESS_CODE){
      
      const fpNodesSD= responsedata.respObject.fp_nodes_list
      
      let nodesArray=null;
      if(fpNodesSD){
         nodesArray = fpNodesSD.map(item => ({
          code: item.id.toString(), 
          displayValue: `${item.node_id}`
        }));
      }

      setNodesArray(nodesArray);
      setDataList(fpNodesSD);   
      setFetchStatus(true);

      console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

    }
    else{
      setFetchStatus(false);          
      console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
    }


}
  
  const onDDChangeEvent = (code,value,displayValue,name,id) => {    
    console.log(userAcc);
    setSelectedNode( code); 
    selectedNode=code;
    if(props.OnOptionSelect){
      props.OnOptionSelect(code,value,displayValue,name,id);
    }
    
  };

  // useEffect(() => {    
    
  //   console.log(compName+": Use effect[selectedNode] initialising ",userAcc);    
  //   if(defaultSelectedNode){
  //     setSelectedNode( defaultSelectedNode); 
  //     if(props.OnOptionSelect){       
  //       props.OnOptionSelect(defaultSelectedNode,defaultSelectedNode);
  //     }
  //   }


  // }, [userAcc]);


  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising ",userAcc);    
    fetchData();

  }, []);
 
  return (
        <>
       
                <Stack direction={{ xs: 'column', sm: 'row' }} paddingBottom={2}
                   alignItems="center" justifyContent="space-between">

                    <Stack direction="row" alignItems="center" spacing={1}>
                      

                        {
                          (nodesArray && nodesArray.length >0 ) &&

                          <>
                            <Typography textAlign="right" fontWeight="400"  color={'text.headers'}>
                                Select Franchisee Node: 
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
                              You have no Franchisee nodes under your account.                             
                            </AlertTitle>                              
                              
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
                            * Select a Franchisee Node to view the details
                          </Typography>
                      </>
                    )

                    
                  }
   

                </Stack>

    </>

  );
};

export default SFPNodeSelection;
