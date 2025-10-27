import { useState } from 'react';
import { useSelector } from 'react-redux';
import { matrixLevel_DDOptions, matrixTopUpLevel_DDOptions } from './matrixconfig.jsx';
import MyLevels from './mylevels.jsx';


import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import { Alert } from '@mui/material';
import MetaMaskConnectionStatus from '../../pages/MetaMaskConnectionStatus.jsx';
import SBTabComponent from '../../utils/sbtabcomponent.jsx';
import NodeSelection from './nodeselection.jsx';

const compName='MyLevelsHome';
const MyLevelsHome = () => {
  
  const matrixInfo = useSelector(state => state.userReducer.matrixInfoSD);
  const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);

  var [selectedNode, setSelectedNode] = useState();  
  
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
      const component = <MyLevels level={i} selectedNode={selectedNode} 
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


  const onDDChangeEvent = (code,value,displayValue,name,id) => {    
    setSelectedNode( code); 
    selectedNode=code;
  };

  const pageName='My Team Tree';

  return (
    <>

      <PageHeaderSection PageName={pageName}/>
          { 
            // (matrixInfo)?
            (true)?
              (
              <>            
                
                <NodeSelection OnOptionSelect={onDDChangeEvent}/>       
              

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
                                  {/* ["error","info","success","warning"]*/}
                                      Tree Details not available 
                                  </Alert>  
                                
                            </>
                          )
                          
                        }

                      </>
                    ):
                    (
                      <Alert severity="info">		
                      {/* ["error","info","success","warning"]*/}
                          Please select your node to view your Level Tree 
                      </Alert>  
                    )

                    
                }


              </>
              )
              :
              
              (
                <>  
                    <MetaMaskConnectionStatus/>
                </>
              )
          }


    </>
  );
};

export default MyLevelsHome;
