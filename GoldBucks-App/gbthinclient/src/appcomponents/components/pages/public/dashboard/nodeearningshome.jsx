import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';


import { Alert, Grid } from '@mui/material';
import NodeEarnings from '@/appcomponents/components/signalsroom/matrix/nodeearnings';




const compName='NodeEarningsHome';
const NodeEarningsHome = (props) => {
  
  const matrixInfo = useSelector(state => state.userReducer.matrixInfoSD);    
  console.log(compName+' : Node earning ',props.nodeEarnings);
	const nodeEarnings = props.nodeEarnings;

  //const [nodeEarnings, setNodeEarnings] = useState(props.nodeEarnings);

  var nodesArray = null;
  if(matrixInfo){
     nodesArray = matrixInfo.map(item => ({
      code: item.id.toString(), 
      displayValue: item.name 
    }));
  }
 
  useEffect(() => {    
    
    console.log(compName+": Use effect[nodeEarnings] initialising");    


  }, [nodeEarnings]);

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

  const pageName='Node Earnings';

  return (
    <>
			{console.log(`${compName}: Rendering .... `,nodeEarnings)}

        <>
          <Grid container spacing={2}>
        
          {
            (nodeEarnings && nodeEarnings?.total_earnings >0)?
            (
              <>
                  <Grid item xs={12} sm={12} md={12}>						
                    <NodeEarnings nodeEarnings={nodeEarnings}/>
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



export default NodeEarningsHome;
