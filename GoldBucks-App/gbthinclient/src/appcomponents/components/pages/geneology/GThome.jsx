import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';




import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import { Alert } from '@mui/material';
import GTBase from './GTBase.jsx';

import MatrixAPI from '../../api/matrixapi.jsx';
import NodeSelection from '../../signalsroom/matrix/nodeselection.jsx';
import { SUCCESS_CODE } from '../../utils/errorcodes.jsx';

const compName='GTHome';
const GTHome = () => {
  
  const matrixInfo = useSelector(state => state.userReducer.matrixInfoSD);  
  
  const userInfo = useSelector(state => state.userReducer.userSD);

  var [selectedNode, setSelectedNode] = useState();  
    
  var nodesArray = null;
  if(matrixInfo){
     nodesArray = matrixInfo.map(item => ({
      code: item.id.toString(), 
      displayValue: item.name 
    }));
  }

  
  const {getMyGenTree} = MatrixAPI();

  const [fetchStatus, setSetFetchStatus] = useState(false);
  const [genealogyData, setGenealogyData] = useState();

  const fetchData = async () => {

    if(userInfo?.email !=null){

          const responsedata = await getMyGenTree({ 
                                                      email:userInfo?.email,
                                                      parent_node_id:selectedNode
                                                      
                                                    });


        if( responsedata.responseCode === SUCCESS_CODE){

            let genTreedata=responsedata.respObject.genealogy_tree;
            if(genTreedata && genTreedata !==null){
              setGenealogyData( genTreedata);
              setSetFetchStatus(true);
              console.log(`${compName}: Success on Fetch details. `,genTreedata);
            }else{
              setSetFetchStatus(false);
              //setErrorMessage("Unable to fetch details.");
              console.error(`${compName}: Geneology data is empty. `);
            }

        }
        else{
        console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }

    }else{
        setSetFetchStatus(false);
        //setErrorMessage("Unable to fetch details.");
        console.error(`${compName}: Unable to fetch details. `);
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

  const pageName='Genealogy Tree';

  return (
    <>
        <PageHeaderSection PageName={pageName}/>


          <> 
              <NodeSelection OnOptionSelect={onDDChangeEvent}/>        
              
              {
                  (selectedNode)?
                  (
                    <>                        
                      <GTBase treeData={genealogyData}/>
                    </>
                  ):
                  (
                    <Alert severity="info">		
                    {/* ["error","info","success","warning"]*/}
                        Please select your node to view the details
                    </Alert>  
                  )
                  
              }

          </>


    </>
  );
};

export default GTHome;
