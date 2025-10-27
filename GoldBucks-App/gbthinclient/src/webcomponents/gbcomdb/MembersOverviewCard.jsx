import { useState,useEffect } from 'react';
import { useTheme } from '@mui/material/styles';

import Chart from 'react-apexcharts';
import getDefaultChartsColors from '@helpers/getDefaultChartsColors';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import CardHeader from '@basecomponents/cardHeader';

import { Alert } from '@mui/material';
import MatrixPublicAPI from '@/appcomponents/components/api/matrixpublicapi';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';

const compName='MembersOverviewCard';
function MembersOverviewCard(props) {

	const [viewBy, setViewBy] = useState('list');
	const [chartViewBy, setChartViewBy] = useState('chart');

	const changeTab = (tabKey) => {
		setViewBy(tabKey);
	};
	const node = props?.node;  	
	const nodeEarnings = props?.nodeEarnings;  	
	const searchNodeId=node?.node_id;
	
	const pageName="My Team Levels"
  
	const {getParentLevels} = MatrixPublicAPI();
  
	const [dataList, setDataList] = useState({ });
	const [fetchStatus, setFetchStatus] = useState(false);

  
	const totalLevels = 12;
  
	// State to hold calculated data for the table
	const [levelData, setLevelData] = useState([]);
  
	// Function to calculate total members at a given level in a 2x2 matrix
	const calculateTotalMembers = (level) => {
	  return Math.pow(2, level);
	};
  
	// Function to calculate percentage booked
	const calculatePercentageBooked = (joined, total) => {
	if (total === 0) return 0;
	return ((joined / total) * 100).toFixed(2); // Percentage formatted to 2 decimal places
	};

  
  
	const fetchData = async () => {
  		  
  
		  if(!searchNodeId){
			//console.error(`${compName}: Unable to fetch details. Node id is invalid` +searchNodeId);
			return;
		  }
		  const responsedata = await getParentLevels({                                             
											parent_node_id:searchNodeId,                                                      
											});
  
  
		  if( responsedata.responseCode === SUCCESS_CODE){
			 
			//let teamList=responsedata.respObject.parent_levels_list;
  
			setDataList( responsedata.respObject.parent_levels_list);   
			setFetchStatus(true);
			console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);
  
		  }
		  else{
			setFetchStatus(false);
			//displayToastMessage(ERROR_TOAST,'Unable to fetch details.');
			console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
		  }
	 
  
	}
  
	  // Calculate and set data for all 10 levels
	  useEffect(() => {
		console.log(compName+": Use effect[dataList] initialising");   
	
		if(dataList && dataList.length > 0){
  
		  const data = [];
		  for (let level = 1; level <= totalLevels; level++) {
			// Find the data for the current level from teamList
			const levelData = dataList.find((item) => item.parent_level === level);
	  
			const totalMembers = calculateTotalMembers(level);
			const membersJoined = levelData ? levelData.count : 0;
			const memberSpaceOpen = totalMembers - membersJoined;
			const percentageBooked = calculatePercentageBooked(membersJoined, totalMembers);
	  
			// Push the calculated data into the array
			data.push({
			  level,
			  totalMembers,
			  membersJoined,
			  memberSpaceOpen,
			  percentageBooked,
			});
		  }
	  
		  // Update state with the calculated level data
		  setLevelData(data);
		}else{
		  console.log('Data list is empty for '+searchNodeId);
		  
		}
  
  
	
  
	  }, [dataList]);
  
	useEffect(() => {    
	  
	  console.log(compName+": Use effect[] initialising");    
	  fetchData();
  
	}, [searchNodeId]);
  
	useEffect(() => {    
	  
	  console.log(compName+": Use effect[] initialising");    
	  fetchData();
  
	}, []);
  
  

	return (
		<Card>
			<CardHeader title="Members Overview" size="small">
				<ButtonGroup variant="outlined" size="small" aria-label="temporaly button group">
					
					<TabButton changeTab={changeTab} tabKey="list" activeView={viewBy}>
						List View
					</TabButton>
					<TabButton changeTab={changeTab} tabKey="chart" activeView={viewBy}>
						Chart View
					</TabButton>					

				</ButtonGroup>
			</CardHeader>

			{
				(viewBy == 'list')?
				(
					<>

					{
							(fetchStatus)?(
								<>
									<DataTableSection tableName={pageName} tableDescription={'Team level List'}
									dataList={levelData} />

								</>
							):(
								<>
									<Alert severity="info">		
										No records available to be displayed
									</Alert>  
								</>
							)
						}
					</>
				)
				:
				(
					<>
						<CustomersChart activeView={chartViewBy} />
					</>
				)
			}

		</Card>
	);
}
function TabButton({ children, tabKey, changeTab, activeView }) {
	return (
		<Button
			onClick={() => changeTab(tabKey)}
			disableElevation
			variant={activeView === tabKey ? 'contained' : 'outlined'}
		>
			{children}
		</Button>
	);
}

const levelMemberData = 				{
	name: 'Total Level Members',
	data: [2, 4, 8, 16, 32, 64, 128,256,512,1024,2048,4096],
};

const currentlevelMemberData = 				{
	name: 'Current Members',
	data: [2, 4, 8, 16, 32, 64, 108,236,502,1000,1500,2000],
};

function getCustomerGraphConfig(config) {
	return {
		options: {
			colors: getDefaultChartsColors(config?.mode === 'dark' ? 3 : 1),
			fill: {
				opacity: 0.6,
				type: 'solid',
			},
			...(config?.mode === 'dark' && {
				tooltip: {
					theme: 'dark',
				},
			}),

			chart: {
				...(config?.mode === 'dark' && { foreColor: '#fff' }),
				toolbar: {
					show: false,
				},
				zoom: {
					enabled: false,
				},
				parentHeightOffset: 0,
			},
			stroke: {
				width: 0,
				curve: 'straight',
			},
			dataLabels: {
				enabled: false,
			},
			yaxis: {
				seriesName: 'Member Count',
				min: 0,
				max: 4100,
				tickAmount: 7,
				decimalsInFloat: 0,
			},

			xaxis: {
				seriesName: 'Levels',
				min: 0,
				max: 12,
				tickAmount: 7,
				decimalsInFloat: 0,
			},

			grid: {
				xaxis: {
					lines: {
						show: true,
					},
				},
				yaxis: {
					lines: {
						show: true,
					},
				},
			},
			legend: {
				show: true,
				position: 'bottom',
				floating: true,
				offsetY: 20,
			},
		},
		series: {
			chart: [
				levelMemberData,
				currentlevelMemberData,
			],

		},
	};
}

function CustomersChart({ activeView }) {
	const theme = useTheme();
	return (
		<Box
			component={Chart}
			options={getCustomerGraphConfig({ mode: theme.palette.mode })?.options}
			series={getCustomerGraphConfig()?.series?.[activeView]}
			type="area"
			width="100%"
			ml={-1}
		/>
	);
}

function DataTableSection({ tableName,tableDescription, dataList, props }) {



	return (
  
	  <>    
	  <TableContainer component={Paper}>
		<Table sx={{ minWidth: 200 }} size="small" aria-label="a dense table">
		 
		  <TableHead>
			<TableRow>
			  <TableCell>Level</TableCell>
			  <TableCell align="center">Level Members</TableCell>
			  {/* <TableCell align="center">Members Filled</TableCell> */}
			  <TableCell align="center">Open Space</TableCell>
			  <TableCell align="center">%</TableCell>
			</TableRow>
		  </TableHead>
  
		  <TableBody>
			{dataList.map((row,index) => (
			  <TableRow
				key={index}
				sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
			  >
  
				<TableCell align='center'>{row.level}</TableCell>
				<TableCell align='center'>{`${row.membersJoined}/${row.totalMembers}`}</TableCell>
				{/* <TableCell align='center'>{row.membersJoined}</TableCell> */}
				<TableCell align='center'>{row.memberSpaceOpen}</TableCell>
				<TableCell align='center'>{row.percentageBooked}%</TableCell>
  
				
   
			  </TableRow>
			))}
		  </TableBody>
  
		</Table>
	  </TableContainer>
  
	  </>
  
	);
  }
  

export default MembersOverviewCard;
