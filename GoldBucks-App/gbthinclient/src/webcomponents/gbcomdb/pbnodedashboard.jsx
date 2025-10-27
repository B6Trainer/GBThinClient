import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

import PageHeader from '@basecomponents/pageHeader';

import MatrixPublicAPI from '@/appcomponents/components/api/matrixpublicapi';
import AppUtil from '@/utils/helpers/apputils';
import ActivitiesCard from './activitiesCard';
import CustomerCard from './MembersOverviewCard';
import EarningChartCard from './EarningChartCard';
import LevelProgressCard from './levelProgressCard';
import EarningsDayWiseCard from './EarningsDayWiseCard';
import SearchCard from './searchcard';
import { ERROR_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay';

const compName='PBNodeDashboard';
function PBNodeDashboard(props) {

	
	const {getNodeEarnings} = MatrixPublicAPI();
		


	const [searchParams, setSearchParams] = useSearchParams();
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

	const [node, setNode] = useState();  
	const [nodeEarnings, setNodeEarnings] = useState();


	const fetchData = async (selectedNodeId) => {


		if(!selectedNodeId || selectedNodeId == null){
			displayToastMessage(ERROR_TOAST,"Please enter a valid node ");
			setNode(undefined);			
			setNodeEarnings(undefined); 
			return ;
		}
       
        const responsedata = await getNodeEarnings({ 
                                            node_id:selectedNodeId                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
			setNode(responsedata.respObject?.node_earnings?.node);
          	setNodeEarnings( responsedata.respObject.node_earnings);  			  

          	console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
			setNode(undefined);			
			setNodeEarnings(undefined); 
          	displayToastMessage(ERROR_TOAST,"Request failed: "+responsedata.responseMessage);
       	 	console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }
  

  	}

	useEffect(() => {    
		
		console.log(compName+": Use effect[node] initialising",node);    


	}, [node]);


	const search = (selectedNodeId) => {    		 
		fetchData(selectedNodeId);
	};



	return (
		<>
			<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
			{/* <PageHeader title="Community Node Dashboard">

			</PageHeader> */}
			<header className="section-header">
              <h3>Community Node Dashboard</h3>
            </header>

			<Grid container spacing={3}>
				<Grid
					item
					xs={12}
					sm={6}
					md={3}
					order={{
						xs: 1,
						sm: 1,
						md: 1,
					}}
				>
					<Stack spacing={3} direction="column">
						<SearchCard search={search} node={node} nodeEarnings={nodeEarnings}/>
						<EarningChartCard node={node} nodeEarnings={nodeEarnings}/>			
						<LevelProgressCard node={node} nodeEarnings={nodeEarnings}/>
						
						
					</Stack>
				</Grid>
				<Grid
					item
					xs={12}
					sm={12}
					md={6}
					order={{
						xs: 2,
						sm: 2,
						md: 2,
					}}
				>
					<Stack spacing={3} direction="column">
						<CustomerCard  node={node} nodeEarnings={nodeEarnings}/>
						<EarningsDayWiseCard  node={node} nodeEarnings={nodeEarnings}/>						
					</Stack>
				</Grid>
				<Grid item xs={12} sm={6} md={3} 									
									order={{
										xs: 3,
										sm: 3,
										md: 3,
									}}>
					<Stack spacing={3} direction="column">
					<ActivitiesCard  node={node} nodeEarnings={nodeEarnings}/>
					</Stack>
				</Grid>
			</Grid>
		</>
	);
}

export default PBNodeDashboard;
