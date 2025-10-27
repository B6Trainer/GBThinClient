import React, {useState, useEffect} from 'react';
import {useSelector} from 'react-redux'



import { matrixNodeStatus_DDOptions ,matrixTopUpLevel_DDOptions} from '@appcomponents/signalsroom/matrix/matrixconfig';
import ActivateNodeModal from '@appcomponents/pages/activatenodemodal';

import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import CardHeader from '@basecomponents/cardHeader';
import DataTable from '@basecomponents/dataTable';
import { Alert } from '@mui/material';

import VisibilityIcon from '@mui/icons-material/Visibility';
import { IconButton, Tooltip } from '@mui/material';
import SyncIcon from '@mui/icons-material/Sync';
import LinearProgress from '@mui/material/LinearProgress';



const compName='AdDirectsList';
const AdDirectsList = (props) => {


  const pageName="Direct Referral List";
  
  const displayList = (props.displayList && props.displayList.length > 0)?props.displayList:{};
  const fetchStatus = (props.displayList && props.displayList.length > 0)?true:false;
  //setFetchStatus(status);


  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,displayList)}
        {/* <CountrySelect OnOptionSelect={onOptionSelect} OnInputChange={onInputChange} DefaultValue={'IN'}/>
        <InputDrawDown id={'Test id'} DrawDownList={generalStatus_DDOptions} OnOptionSelect={onOptionSelect} OnInputChange={onInputChange} /> */}


        {
          (fetchStatus)?(
            <>
                <DataTableSection tableName={pageName} tableDescription={'List of Direct Referrals'}
                   dataList={displayList} reload={props?.reload}/>

            </>
          ):(
            <>
                <Alert severity="info">		
                  {/* ["error","info","success","warning"]*/}
                      No records available to be displayed
                </Alert>  
            </>
          )
      }
       


    </>
  );
}

    const getHeadCells = [
      {
        id: 'sponsor_node_id',
        numeric: false,
        disablePadding: false,
        label: 'Sponsor Node Id',
      },
      {
        id: 'child_node_id',
        numeric: false,
        disablePadding: false,
        label: 'Child Node Id',
      },
      {
        id: 'created by',
        numeric: false,
        disablePadding: false,
        label: 'Created by',
      },
      {
        id: 'joining_date',
        numeric: false,
        disablePadding: false,
        label: 'Joining Date',
      },

    ];  


    function DataTableSection({ tableName,tableDescription, dataList, reload,props }) {

      const [selectedItem, setSelectedItem] = useState(null);
      const [displayModel, setDisplayModel] = useState(false);
      
      const closeModal = (updated) => {        
        setDisplayModel(false);        
        setSelectedItem(null);      
      };
    
      const openModal = async (selectedItem) => {        
        setSelectedItem(selectedItem);       
        setDisplayModel(true);        
      }


      return (

        <>
        
        <Card component="section" type="section">
          <CardHeader title={`${tableName}`} subtitle={`${tableDescription}`}>

            {
              (reload) &&
                <Stack direction="row">
                    <IconButton size="medium" title='Refresh' onClick={reload}>
                        <SyncIcon fontSize="inherit" />
                    </IconButton>
                </Stack>

            }



          </CardHeader>
          <DataTable
            {...props}
            headCells={getHeadCells}
            rows={dataList}
            emptyRowsHeight={{ default: 66.8, dense: 46.8 }}
            render={(row) => (
              <TableRow hover tabIndex={-1} key={row.id}>
               
                <TableCell onClick={() => openModal(row.sponsor_node_id)} >           
                  <Stack direction="row">
                    <IconButton size="small" title='View'>
                        <VisibilityIcon fontSize='small' color="info"/>
                        <Typography ml={1} textAlign="center" color='primary' variant="body2">{ row.sponsor_node_id}</Typography>
                    </IconButton>                    
                  </Stack>  
                </TableCell>

                <TableCell onClick={() => openModal(row.child_node_id)} >           
                  <Stack direction="row">
                    <IconButton size="small" title='View'>
                        <VisibilityIcon fontSize='small' color="info"/>
                        <Typography ml={1} textAlign="center" color='primary' variant="body2">{ row.child_node_id}</Typography>
                    </IconButton>                    
                  </Stack>  
                </TableCell>
                
                
                <TableCell align="left">{row?.created_by}</TableCell>
                <TableCell align="left">{row?.createdDate}</TableCell>

              </TableRow>
            )}
          />
        </Card>
        

        {displayModel && <ActivateNodeModal closeFunction={closeModal}                                       
                                              selectedItem={selectedItem}         
                                      />}
        </>

      );
    }

export default AdDirectsList;
