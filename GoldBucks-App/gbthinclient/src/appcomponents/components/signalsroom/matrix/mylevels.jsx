import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

import { SUCCESS_CODE } from '../../utils/errorcodes.jsx';


import { matrixTopUpLevel_DDOptions2 } from './matrixconfig.jsx';

import MatrixAPI from '../../api/matrixapi.jsx';

import DataTable from '@basecomponents/dataTable';
import { IconButton } from '@mui/material';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import VisibilityIcon from '@mui/icons-material/Visibility';


import TabDisplay from '@/appcomponents/elements/TabDisplay.jsx';

import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import DonutSmallOutlinedIcon from '@mui/icons-material/DonutSmallOutlined';
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined';
import QueryStatsOutlinedIcon from '@mui/icons-material/QueryStatsOutlined';

const compName='MyLevels'
const MyLevels = (props) => {
    
  const userInfo = useSelector(state => state.userReducer.userSD)
   
  const listName='node_level_mapping_DTO_list';
  const selectedNode=props?.selectedNode;
  const tabName=props?.tabName;
  const maxClient=props?.maxClient;

  const {getMyTree} = MatrixAPI();

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const clearMessage = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };
  
  const [fetchStatus, setSetFetchStatus] = useState(false);

  const [formData, setFormData] = useState({  });

  const saveFormData = ( id, name, value) => {
      console.log(`${compName}: Saving Formdata -- Id:'${id}' Name:'${name}' Value:'${value}' `);

      const existingRecord = formData[listName][id];
      const existingValue=existingRecord[name];
      if(existingValue!== value){            
          const updatedRecord = { ...existingRecord, [name]: value , modified:true};
          const updatedList = [...formData[listName]];
          updatedList[id] = updatedRecord;
  
          setFormData(prevFormData => ({
              ...prevFormData,
              [listName]: updatedList
          }));
      }else{
          console.log(`${compName}: No change in Element update- FormData value:'${existingValue}' New Value:'${value}' `);
      }


  };

  const onDDChange = (event) => {
    var {value, id , name}= event;
    saveFormData( id,name,value); 
  };



    const fetchData = async () => {

        if(userInfo?.email !=null){

              const responsedata = await getMyTree({ 
                                                          email:userInfo?.email,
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

        }else{
            setSetFetchStatus(false);
            setErrorMessage("Unable to fetch details.");
            console.error(`${compName}: Unable to fetch details. `);
        }
       

    }
    
    const reload = async () => {
        clearMessage(); 
        fetchData();         
    };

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
            color: 'secondary.main',
            name: 'Level',
            total: tabName,
            Icon: DonutSmallOutlinedIcon,
        },
        {
            id: 2,
            color: 'cuaternary.main',
            name: 'Max Clients',
            total: maxClient.toLocaleString(),
            Icon: QueryStatsOutlinedIcon,
        },
        {
            id: 3,
            color: 'tertiary.400',
            name: 'Clients Joined',
            total: formData[listName]?.length.toLocaleString(),
            Icon: AssessmentOutlinedIcon,
        },
        {
            id: 4,
            color: 'success.main',
            name: 'Open space',
            total: (maxClient-formData[listName]?.length).toLocaleString(),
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
      label: 'Member Node Id',
    },
    {
        id: 'node_Name',
        numeric: false,
        disablePadding: false,
        label: 'Member Node Name',
    },
    {
        id: 'amount',
        numeric: false,
        disablePadding: false,
        label: 'Amount',
    },
    {
        id: 'parent_node_id',
        numeric: false,
        disablePadding: false,
        label: 'Parent Node Id',
    },
    {
        id: 'Sponsor_node_id',
        numeric: false,
        disablePadding: false,
        label: 'Sponsor Node Id',
    },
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
        label: 'TopUp Level',
    }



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
{/* 
                <TableCell align="left">                  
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
              

              <TableCell  >           
              <Stack direction="row">
                <IconButton size="small" title='View'>
                    <VisibilityIcon fontSize='small' color="info"/>
                    <Typography ml={1} textAlign="center" color='primary' variant="body2">{ row.child_node_dto.node_id}</Typography>
                </IconButton>                    
              </Stack>  
              </TableCell>

              <TableCell>{row.child_node_dto.name}</TableCell>
              <TableCell>{row.child_node_dto.amount}</TableCell>
              <TableCell>{row.parent_node_dto.node_id}</TableCell>
              <TableCell>{row.child_node_dto.sponsor_node_id}</TableCell>
              <TableCell>{row.child_node_dto.direct_matrix}</TableCell>
              
              <TableCell>              
                {matrixTopUpLevel_DDOptions2.find(option => 
                                                            option.code === row.child_node_dto.topup_level)?.displayValue}
              </TableCell>


              


            </TableRow>
          )}
        />
      </Card>
    );
  }

export default MyLevels;

