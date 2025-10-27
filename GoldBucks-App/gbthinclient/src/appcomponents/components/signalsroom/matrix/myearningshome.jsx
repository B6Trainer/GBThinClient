import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';


import MatrixAPI from '../../api/matrixapi.jsx';
import { SUCCESS_CODE } from '../../utils/errorcodes.jsx';


import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import { Alert, Grid } from '@mui/material';
import MetaMaskConnectionStatus from '../../pages/MetaMaskConnectionStatus.jsx';
import { ERROR_TOAST } from '../../utils/constants.jsx';
import EarningPieChart from './earningspiechart.jsx';
import NodeEarnings from './nodeearnings.jsx';
import NodeSelection from './nodeselection.jsx';
import NodeEarningsList from './NodeEarningsList.jsx';

const compName='MyEarningsHome';
const MyEarningsHome = () => {
  
  const matrixInfo = useSelector(state => state.userReducer.matrixInfoSD);    
  const userInfo = useSelector(state => state.userReducer.userSD);

  var [selectedNode, setSelectedNode] = useState();  
  const {getMyPayment,getNodeEarnings,getNodePayment} = MatrixAPI();
  const [nodeEarnings, setNodeEarnings] = useState({ });

  var nodesArray = null;
  if(matrixInfo){
     nodesArray = matrixInfo.map(item => ({
      code: item.id.toString(), 
      displayValue: item.name 
    }));
  }

  


	const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
  
	
	const displayToastMessage = (variant, message) => {
    if(variant !== null){
      setVariant(variant);
      setToastMessage(message);
    }else{
      setVariant(null);
      setToastMessage(null);
    }

	  setToggleMessage(!toggleMessage);
	};

  const fetchData = async () => {

    if(userInfo?.email !=null){

        
        const responsedata = await getNodeEarnings({ 
                                            email:userInfo?.email,
                                            node_id:selectedNode                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setNodeEarnings( responsedata.respObject.node_earnings);   
          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
          displayToastMessage(ERROR_TOAST,"Unable to fetch Payment details.");
        console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }
  

    }else{
        
      displayToastMessage(ERROR_TOAST,"Unable to fetch details. User is not logged in");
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

  const pageName='My Earnings';

  return (
    <>
			{console.log(`${compName}: Rendering .... `,nodeEarnings,(nodeEarnings && nodeEarnings?.total_earnings >0))}
        <PageHeaderSection PageName={pageName}/>

              <>
                <NodeSelection OnOptionSelect={onDDChangeEvent}/>   

                <Grid container spacing={2}>
						
              {
                (nodeEarnings && nodeEarnings?.total_earnings >0)?
                (
                  <>
                      <Grid item xs={12} sm={12} md={8}>						
                        <NodeEarnings nodeEarnings={nodeEarnings}/>
                        <NodeEarningsList selectedNode={nodeEarnings?.node?.node_id}/>
                      </Grid>

                      <Grid item xs={12} sm={12} md={4}>
                      
                      { 
                        <>
                        <EarningPieChart nodeEarnings={nodeEarnings}/>
                        
                        </>
                      }
                        
                      </Grid>
                  </>
                )
                :
                (
                  <>
                      <Grid item xs={12} sm={12} md={4}>
                          <Alert severity="info">		
                        {/* ["error","info","success","warning"]*/}
                            No earnings available to display 
                        </Alert>  
                      </Grid>

                  
                  </>
                )
              }


              </Grid>


              </>
 



    </>
  );
};



export default MyEarningsHome;
