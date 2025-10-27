import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';


import MatrixAdminAPI from '../../../api/matrixadminapi.jsx';
import { SUCCESS_CODE } from '../../../utils/errorcodes.jsx';

import ToastDisplay from '@/appcomponents/components/common/toastdisplay.jsx';
import { ERROR_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import PageHeaderSection from '@appcomponents/pages/pageheadersection.jsx';
import BadgeTwoToneIcon from '@mui/icons-material/BadgeTwoTone';
import { Alert, Button, Stack, Typography } from '@mui/material';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import AdDirectsList from './addirectslist.jsx';


const compName='AdDirectsHome';
const AdDirectsHome = () => {

  
  
  const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
  const userInfo = useSelector(state => state.userReducer.userSD);

  var [selectedNode, setSelectedNode] = useState();  
  
  const {getAdDirects} = MatrixAdminAPI();
  const [displayList, setDisplayList] = useState({ });
  
  const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
  

	const displayToastMessage = (variant, message) => {
		if(variant == null){
			setVariant(null);
			setToastMessage('');
		}else{
			setVariant(variant);
			setToastMessage(message);
		}		
		setToggleMessage(!toggleMessage);
	};


  const fetchData = async () => {

    if(userInfo?.email !=null){


        var searchNode=(selectedNode)?selectedNode:0;
        const responsedata = await getAdDirects({ 
                                            email:userInfo?.email,
                                            node_id:searchNode                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setDisplayList( responsedata.respObject.directs_list);   
          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{          
          displayToastMessage(ERROR_TOAST,'Unable to fetch Payment details');
          console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }

        
  

    }else{
        
        setErrorMessage("Unable to fetch details. User not logged in");
        console.error(`${compName}: Unable to fetch details. User not logged in `);
    }
   

  }

  useEffect(() => {    
    
    console.log(compName+": Use effect[selectedNode] initialising");    
    //fetchData();

  }, [selectedNode]);

  const onDDChangeEvent = (code,value,displayValue,name,id) => {    
    setSelectedNode( code); 
    selectedNode=code;
    //fetchData();

  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;    
    setSelectedNode(value)        
  };

  const search = (e) => {       
    fetchData()        
  };

  const reload = (e) => {       
    fetchData()        
  };

  const pageName='All Direct Referrals';

  return (
    <>
		  <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
      <PageHeaderSection PageName={pageName}/>


          <>              
       
                <Stack my={2} direction={{ xs: 'column', sm: 'row' }}
                  spacing={2} alignItems="center" justifyContent="space-between">

                    <Stack direction="row" alignItems="center" spacing={6}>
                        <Typography fontSize="20px" textAlign="right" fontWeight="400" >
                            Node Id: 
                        </Typography>

                        {/* <InputDrawDown id={'node_id'} DrawDownList={nodesArray} 
                               OnOptionSelect={onDDChangeEvent} 
                               DefaultValue={selectedNode} />  */}


                        <TextField
                              label="Enter Node Id"
                              onChange={handleFieldChange}
                              value={selectedNode}
                              name='node_id'
                              variant="outlined"
                              size='small'
                              fullWidth
                              helperText="Enter the node id that you wish to search"
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <BadgeTwoToneIcon />
                                  </InputAdornment>
                                ),
                                inputProps: {
                                  autoComplete: 'off',
                                  maxLength: 40, 
                                },
                              }}
                            /> 

                        <Button variant="contained" 
                              onClick={search} type="submit">Search</Button> 
                    </Stack>

                  {
                    (displayList)?
                    (
                      <>
                      
                          <Alert severity="info">		
                          {/* ["error","info","success","warning"]*/}
                              <div>
                              You have selected :  
                              </div>
                              <div>
                              Nodeid: {selectedNode}
                              </div>
                              
                          </Alert>  

                      </>
                    ):
                    (
                      <>
                          <Typography
                            fontSize="15px" textAlign="center"fontWeight="200" borderBottom={0} borderColor="secondary.main">
                            *Select a wallet to view the direct referrals
                          </Typography>
                      </>
                    )

                    
                  }
   

                </Stack>
   
            
            {
                (displayList)?
                (
                  <>                        
                    {/* <DirectsList displayList={displayList}/> */}
                    <AdDirectsList displayList={displayList} reload={reload}/>
                  </>
                ):
                (
                  <Alert severity="info">		
                  {/* ["error","info","success","warning"]*/}
                      Please select a node to view the details
                  </Alert>  
                )
                
            }

          </>


    </>
  );
};

export default AdDirectsHome;
