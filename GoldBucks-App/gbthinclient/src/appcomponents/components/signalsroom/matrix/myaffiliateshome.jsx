import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import MatrixAPI from '../../api/matrixapi.jsx';

import { SUCCESS_CODE } from '../../utils/errorcodes.jsx';

import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import { Alert } from '@mui/material';
import NodeSelection from './nodeselection.jsx';
import AffiliatesList from './affiliateslist.jsx';

const compName='MyAffiliatesHome';
const MyAffiliatesHome = () => {

  
  const matrixInfo = useSelector(state => state.userReducer.matrixInfoSD);    
  const userInfo = useSelector(state => state.userReducer.userSD);

  var [selectedNode, setSelectedNode] = useState();  
  const {getMyAffiliates} = MatrixAPI();
  const [displayList, setDisplayList] = useState({ });

  var nodesArray = null;
  if(matrixInfo){
     nodesArray = matrixInfo.map(item => ({
      code: item.id.toString(), 
      displayValue: item.name 
    }));
  }
  

  const fetchData = async () => {

    if(userInfo?.email !=null){
        
        const responsedata = await getMyAffiliates({ 
                                            email:userInfo?.email,
                                            node_id:selectedNode                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setDisplayList( responsedata.respObject.nodes_list);   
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

  const pageName='My Affiliates';

  return (
    <>
        <PageHeaderSection PageName={pageName}/>



              <>       
             

              <NodeSelection OnOptionSelect={onDDChangeEvent}/>        
              
              {
                  (selectedNode)?
                  (
                    <>                        
                      <AffiliatesList displayList={displayList}/>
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

export default MyAffiliatesHome;
