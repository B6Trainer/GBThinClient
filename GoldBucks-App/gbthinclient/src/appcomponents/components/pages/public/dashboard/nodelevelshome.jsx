import { useSelector } from 'react-redux';

import { Alert } from '@mui/material';

import NodeLevels from './nodelevels.jsx';
import SBTabComponent from '@/appcomponents/components/utils/sbtabcomponent.jsx';
import { matrixLevel_DDOptions } from '@/appcomponents/components/signalsroom/matrix/matrixconfig.jsx';

const compName='NodeLevelsHome';
const NodeLevelsHome = (props) => {

  const selectedNode = props.selectedNode;  
  const matrixInfo = useSelector(state => state.userReducer.matrixInfoSD);
  const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);
  
  const matrixLevel=(matrixPlanInfo)?matrixPlanInfo?.level:0;
  const matrixSize=(matrixPlanInfo)?matrixPlanInfo?.size:0;
  
  const structure = [];
  const newstructure = [];  
  var maxClient = 1;
  for (let i = 1; i <= matrixLevel; i++) {
      const levelKey = 'L' + i;
      const displayValue = matrixLevel_DDOptions.find(option =>option.code == i)?.displayValue
      //const displayValue = 'Level-' + i;
      maxClient=maxClient*matrixSize;
      const component = <NodeLevels level={i} selectedNode={selectedNode} 
                                  tabName={displayValue} maxClient={maxClient}/>;
      
      structure.push({
          [levelKey]: {
              code: levelKey,
              displayValue: displayValue,
              component: component
          }
      });

      newstructure.push(
        {
            code: levelKey,
            displayValue: displayValue,   
            component: component         
        }
      );

  }


  const defaultTab='L1';
  var nodesArray = null;
  if(matrixInfo){
     nodesArray = matrixInfo.map(item => ({
      code: item.id.toString(), 
      displayValue: item.name 
    }));
  }



  return (
    <>
              <>            
    
                {
                    (selectedNode)?
                    (
                      <>
                        
                        {
                          (newstructure && newstructure.length>0) ?(
                            
                            <>
                              <SBTabComponent structure={newstructure} defaultTab={defaultTab}/>  
                            </>
                          ) :(                    
                            <>
                                
                                  <Alert severity="warning">		
                                      Tree Details not available 
                                  </Alert>  
                                
                            </>
                          )
                          
                        }

                      </>
                    ):
                    (
                      <Alert severity="info">		
                      
                          Please select your Node id to the Node Team
                      </Alert>  
                    )

                    
                }


              </>

    </>
  );
};

export default NodeLevelsHome;
