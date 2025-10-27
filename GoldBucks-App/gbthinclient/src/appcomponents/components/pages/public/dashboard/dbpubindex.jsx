import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import calcHeaderHeight from '@helpers/layoutHeight';
import { v4 as uuid } from 'uuid';

// MUI
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Button, IconButton, Stack, TextField } from '@mui/material';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import ListItemIcon from '@mui/material/ListItemIcon';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Typography from '@mui/material/Typography';

import PageHeader from '@basecomponents/pageHeader';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CurrencyBitcoinIcon from '@mui/icons-material/CurrencyBitcoin';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import SearchIcon from '@mui/icons-material/Search';


import MatrixPublicAPI from '@/appcomponents/components/api/matrixpublicapi';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import { ERROR_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import { copyToClipboard2 } from '@/appcomponents/components/utils/util';
import AppUtil from '@/utils/helpers/apputils';
import ParentLevelsList from '../homepage/reports/ParentLevelsList';
import NodeEarningsHome from './nodeearningshome';
import NodeEarningsList from './NodeEarningsList';
import NodeLevelsHome from './nodelevelshome';
import EarningPieChart from '@/appcomponents/components/signalsroom/matrix/earningspiechart';




const compName='DBPubIndex';
function DBPubIndex(props) {


	const {getNodeEarnings} = MatrixPublicAPI();
	const { generateSimpleAccountReferral} = AppUtil();   
	var [selectedNode, setSelectedNode] = useState(props.nodeId || '');  
	let [nodeEarnings, setNodeEarnings] = useState();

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

	var [nodeId, setNodeId] = useState();  
	var [refURL, setRefURL] = useState();  


	const changeSectionHandler = (sectionName) => {
		window.scrollTo({
			top: 0,
			left: 0,
			behavior: 'smooth',
		});
		setSearchParams({ section: sectionName });
	};

	const fetchData = async () => {

       
        const responsedata = await getNodeEarnings({ 
                                            node_id:selectedNode                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setNodeEarnings( responsedata.respObject.node_earnings);  
		  //nodeEarnings=responsedata.respObject.node_earnings;
		  let nodeId=responsedata.respObject?.node_earnings?.node?.node_id;
		  setNodeId(nodeId); 
		  let node=responsedata.respObject?.node_earnings?.node;
		  //let refURL = (nodeId)?generateAccountReferral(nodeId):''; 
		  let refURL = (node?.encoded_id)?generateSimpleAccountReferral(node?.encoded_id):'Not available'; 
		  setRefURL(refURL);

          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
			setNodeId(undefined); 
			setNodeEarnings(undefined); 
          	displayToastMessage(ERROR_TOAST,"Request failed: "+responsedata.responseMessage);
       	 	console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }
  

  	}

  useEffect(() => {    
    
    console.log(compName+": Use effect[nodeEarnings] initialising",nodeEarnings);    


  }, [nodeEarnings]);


  const search = () => {    
    
    fetchData();

  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;    
    setSelectedNode(value)        
  };

  const menuOptions = [
	{
		id: uuid(),
		name: 'Earning Summary',
		Icon: AccountBalanceIcon,
		text: 'Earning Summary',
		renderSection:  (nodeEarnings) => <NodeEarningsHome nodeEarnings={nodeEarnings}/>,
	},

	{
		id: uuid(),
		name: 'Earning Chart',
		Icon: CurrencyBitcoinIcon,
		text: 'Earning Chart',
		renderSection:  (nodeEarnings) => <EarningPieChart nodeEarnings={nodeEarnings}/>,		
	},

	{
		id: uuid(),
		name: 'Earning List',
		Icon: CurrencyBitcoinIcon,
		text: 'Earning List',
		renderSection:  () => <NodeEarningsList selectedNode={nodeId}/>,		
	},
	
	{
		id: uuid(),
		name: 'Node Team',
		Icon: Person2OutlinedIcon,
		text: 'Team',
		renderSection:  () => <NodeLevelsHome selectedNode={nodeId}/>,
	},

	{
		id: uuid(),
		name: 'Team Levels',
		Icon: Person2OutlinedIcon,
		text: 'Team Levels List',
		renderSection:  () => <ParentLevelsList ParentNodeId={nodeId}/>,
	},



	];

	const activeSection = searchParams.get('section') || menuOptions[0].name;

	return (
		<>
		    <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

			<Stack paddingTop={5}>
				<PageHeader title="Public Dashboard View">

				</PageHeader>
				<Grid container rowSpacing={2} columnSpacing={4}>
					<Grid item xs={12} sm={4} md={3}>
						<Card
							sx={{
								position: 'sticky',
								top: `${calcHeaderHeight('nav', false) + 30}px`,
							}}
							component="aside"
						>

						<Typography variant="subtitle1">{`Enter the Node Id to search`}</Typography>
						<Stack my={1}
										direction={{ xs: 'row', sm: 'row' }}
										spacing={3}
										alignItems="center"
										justifyContent="space-between"
									>


								<TextField variant="outlined" fullWidth name='node_id'								 
									value={selectedNode || ''} onChange={handleFieldChange}
								/>							

								<Button  disableElevation variant="contained" endIcon={<SearchIcon />} onClick={search}>
									Search
								</Button>
						</Stack>

							{/* <Divider sx={{ borderColor: 'primary.light', my: 1 }} /> */}

							{
								(nodeId)&&
								<>
										
										<Stack my={1}
											direction={{ xs: 'row', sm: 'row' }}
											spacing={3}
											alignItems="center"
											justifyContent="space-between"
										>

											<Typography variant="subtitle1">{`Node Id: ${nodeId || ''}`}</Typography>
											
											<IconButton size="small" title='Referal URL' onClick={() => copyToClipboard2(refURL)}>
													<ContentCopyIcon fontSize='small' color="info"/>					
													<Typography textAlign="center" variant="h6" component="h6">
														{`Copy referral link` }
													</Typography>
											</IconButton>  

										</Stack>

										
										<Divider sx={{ borderColor: 'primary.light', my: 1 }} />
										<MenuList
											sx={{
												'& .MuiMenuItem-root': {
													borderRadius: 2,
												},
											}}
										>
											{menuOptions.map(({ id, name, Icon, text }) => (
												<MenuListItem
													key={id}
													text={text}
													Icon={Icon}
													onClick={() => changeSectionHandler(name)}
													selected={activeSection === name}
												/>
											))}

										</MenuList>
								
								
								</>
								
							}

						</Card>

					</Grid>
					<Grid item xs={12} sm={8} md={9}>
						{menuOptions.find((option) => option.name === activeSection)?.renderSection(nodeEarnings)}
						
					</Grid>
				</Grid>
			</Stack>

		</>
	);
}

function MenuListItem({ Icon, text, ...props }) {
	return (
		<MenuItem {...props}>
			<ListItemIcon>
				<Icon fontSize="medium" />
			</ListItemIcon>
			{text}
		</MenuItem>
	);
}

export default DBPubIndex;
