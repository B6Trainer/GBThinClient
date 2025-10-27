import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';


import DataTable from '@basecomponents/dataTable';
import { IconButton } from '@mui/material';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import VisibilityIcon from '@mui/icons-material/Visibility';


import TabDisplay from '@/appcomponents/elements/TabDisplay.jsx';

import MatrixPublicAPI from '@/appcomponents/components/api/matrixpublicapi.jsx';
import { matrixRewards_DDOptions, matrixTopUpLevel_DDOptions2 } from '@/appcomponents/components/signalsroom/matrix/matrixconfig.jsx';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import DonutSmallOutlinedIcon from '@mui/icons-material/DonutSmallOutlined';
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined';
import QueryStatsOutlinedIcon from '@mui/icons-material/QueryStatsOutlined';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';

const compName='NodeLevels'
const NodeLevels = (props) => {
    
  
  const listName='node_level_mapping_DTO_list';
  const selectedNode=props?.selectedNode;
  const tabName=props?.tabName;
  const maxClient=props?.maxClient;
  

  const {getNodeTeam} = MatrixPublicAPI();


  const [fetchStatus, setSetFetchStatus] = useState(false);

  const [formData, setFormData] = useState({  });

  // const saveFormData = ( id, name, value) => {
  //     console.log(`${compName}: Saving Formdata -- Id:'${id}' Name:'${name}' Value:'${value}' `);

  //     const existingRecord = formData[listName][id];
  //     const existingValue=existingRecord[name];
  //     if(existingValue!== value){            
  //         const updatedRecord = { ...existingRecord, [name]: value , modified:true};
  //         const updatedList = [...formData[listName]];
  //         updatedList[id] = updatedRecord;
  
  //         setFormData(prevFormData => ({
  //             ...prevFormData,
  //             [listName]: updatedList
  //         }));
  //     }else{
  //         console.log(`${compName}: No change in Element update- FormData value:'${existingValue}' New Value:'${value}' `);
  //     }


  // };



    const fetchData = async () => {
 
              const responsedata = await getNodeTeam({                                                           
                                                          parent_node_id:selectedNode,
                                                          level:props?.level
                                                        });


            if( responsedata.responseCode === SUCCESS_CODE){
                setFormData( {[listName]: responsedata.respObject[listName]});
                setSetFetchStatus(true);
                console.log(`${compName}: Success on Fetch details. `,responsedata.respObject[listName]);
            }
            else{
            console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
            }

       

    }
    
    useEffect(() => {
        console.log(`${compName}: UseEffect[] initialising ...`);
        fetchData();   

    }, []);

    useEffect(() => {
        console.log(`${compName}: UseEffect[selectedNode] initialising ...`,selectedNode);
        fetchData();   

    }, [selectedNode]);


 

    const LEVEL_SUMMARY_DATA = [
        {
            id: 1,
            color: 'success.main',
            name: 'Level',
            total: tabName,
            Icon: DonutSmallOutlinedIcon,
        },
        {
            id: 2,
            color: 'success.main',
            name: 'Max Members',
            total: maxClient.toLocaleString(),
            Icon: QueryStatsOutlinedIcon,
        },
        {
            id: 3,
            color: 'success.main',
            name: 'Members Joined',
            total: formData[listName]?.length.toLocaleString(),
            Icon: AssessmentOutlinedIcon,
        },
        {
            id: 4,
            color: 'success.main',
            name: 'Open space',
            total: ((formData[listName]?.length>maxClient)?0:maxClient-formData[listName]?.length).toLocaleString(),
            Icon: MonetizationOnOutlinedIcon,
        },
    ];
  
  return (
    <>    
    {console.log(compName+': Rendering : ',formData)}

        {fetchStatus && 
                <>
                
                <TabDisplay TabData={LEVEL_SUMMARY_DATA}/>
                <DataTableSection dataList={formData[listName]}/>

                </>

        }


    </>
  );
};


const getHeadCells = [

    {
      id: 'node_id',
      numeric: false,
      disablePadding: false,
      label: 'Member Node',
    },

    {
        id: 'parent_node_id',
        numeric: false,
        disablePadding: false,
        label: 'Parent Node',
    },
    // {
    //     id: 'Sponsor_node_id',
    //     numeric: false,
    //     disablePadding: false,
    //     label: 'Sponsor Node Id',
    // },
    {
        id: 'direct_matrix',
        numeric: false,
        disablePadding: false,
        label: `Member's Direct Referrals`,
    },
    {
        id: 'topup_level',
        numeric: false,
        disablePadding: false,
        label: 'Slot Level',
    },


  ];  


function DataTableSection({dataList, props }) {


    return (
      <Card component="section" type="section">

        <DataTable
          {...props}
          headCells={getHeadCells}
          rows={dataList}
          emptyRowsHeight={{ default: 66.8, dense: 46.8 }}
          render={(row) => (

            
            <TableRow hover tabIndex={-1} key={row.id}>

                {/* <TableCell align="left">                  
                  {matrixTopUpLevel_DDOptions.find(option => 
                        option.code === row.topup_level)?.displayValue}        

                    {
                        (row.child_node_dto?.direct_matrix < matrixSize)?(
                        <>
                            
                            <Tooltip title="Add Direct New Node" arrow>
                              <IconButton
                                aria-label="edit"
                                color="info"
                                size="small"
                                sx={{ fontSize: 2 }}
                                onClick={() => createItem(row.child_node_dto)}
                              >
                                <PersonAddAlt1Icon fontSize="medium" />
                              </IconButton>
                            </Tooltip>

                        </>
                        ):(
                        <>

                            <Tooltip title="Add New Node under tree" arrow>
                            <IconButton
                              aria-label="edit"
                              color="warning"
                              size="small"
                              sx={{ fontSize: 2 }}
                              onClick={() => createItem(row.child_node_dto)}
                            >
                              <GroupAddIcon fontSize="medium" />
                            </IconButton>
                          </Tooltip>
                        
                        </>
                        )
                    }         
              </TableCell> */}
              

              <TableCell >           
              <Stack direction="row">
                <IconButton size="small" title='View'>
                    <VisibilityIcon fontSize='small' color="info"/>
                    <Typography ml={1} textAlign="center" color='primary' variant="body2">{ row.child_node_dto.node_id}</Typography>
                </IconButton>                    
              </Stack>  
              </TableCell>
             

              <TableCell>{row.parent_node_dto.node_id}</TableCell>
              {/* <TableCell>{row.child_node_dto.sponsor_node_id}</TableCell> */}
              <TableCell>{row.child_node_dto.direct_matrix}</TableCell>
              
              <TableCell>              
                {matrixTopUpLevel_DDOptions2.find(option =>option.code === row.child_node_dto.topup_level)?.displayValue}
              </TableCell>

 
              


            </TableRow>
          )}
        />
      </Card>
    );
  }

export default NodeLevels;

