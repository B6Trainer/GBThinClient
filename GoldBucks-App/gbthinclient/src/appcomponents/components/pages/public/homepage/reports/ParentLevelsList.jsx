import { useEffect, useState } from 'react';


import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import { Alert } from '@mui/material';

import MatrixPublicAPI from '@/appcomponents/components/api/matrixpublicapi';


import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';


const compName='ParentLevelsList';
const ParentLevelsList = (props) => {

  const pageName="My Team Levels"
  
  const {getParentLevels} = MatrixPublicAPI();

  const [dataList, setDataList] = useState({ });
  const [fetchStatus, setFetchStatus] = useState(false);
  const parentNodeId=props.ParentNodeId;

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

        

        if(!parentNodeId){
          console.error(`${compName}: Unable to fetch details. Sponsor id is invalid` +parentNodeId);
          return;
        }
        const responsedata = await getParentLevels({                                             
                                          parent_node_id:parentNodeId,                                                      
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
        console.log('Data list is empty for '+parentNodeId);
        
      }


  

    }, [dataList]);

  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, [parentNodeId]);

  useEffect(() => {    
    
    console.log(compName+": Use effect[] initialising");    
    fetchData();

  }, []);



  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,dataList)}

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
  );
}


function DataTableSection({ tableName,tableDescription, dataList, props }) {



  return (

    <>    
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
       
        <TableHead>
          <TableRow>
            <TableCell>Level</TableCell>
            <TableCell align="center">Level Space</TableCell>
            <TableCell align="center">Members Filled</TableCell>
            <TableCell align="center">Open Space</TableCell>
            <TableCell align="center">Percentage</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {dataList.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >

              <TableCell align='center'>{row.level}</TableCell>
              <TableCell align='center'>{row.totalMembers}</TableCell>
              <TableCell align='center'>{row.membersJoined}</TableCell>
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

export default ParentLevelsList;
