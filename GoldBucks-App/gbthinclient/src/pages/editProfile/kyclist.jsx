import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes.jsx';
//import MessageDisplay from '../common/messagedisplay.jsx';
import UserAPI from '@/appcomponents/components/api/userapi.jsx';
import { ArrowClockwise, Check2Square, Upload, XSquareFill, ArrowsFullscreen } from 'react-bootstrap-icons';


import { documentTypes,DocumentStatus_DDOptions } from '@/appcomponents/components/common/config.jsx';
import DocumentStatusDropDown from '@/appcomponents/components/utils/documentstatusdropdown.jsx';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import CardHeader from '@basecomponents/cardHeader';
import DataTable from '@basecomponents/dataTable';
import { Alert, Stack } from '@mui/material';

import { IconButton, Tooltip } from '@mui/material';
import SyncIcon from '@mui/icons-material/Sync';

import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';


const compName='KYCList'
const KYCList = (props) => {
    
    const userInfo = useSelector(state => state.userReducer.userSD)
    const acceptedFileFormat='.pdf,.jpg';  
    const listName='kyc_item_list';

    const {uploadKYCfile,downloadKYCfile,getKYCList,updateKYC} = UserAPI();

    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const clearMessage = () => {
        setErrorMessage('');
        setSuccessMessage('');
    };

    const [reloadEvent, setReloadEvent] = useState(props.reloadEvent);
    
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

            var requestBody ={ 
                email:userInfo?.email,
                user_email:userInfo?.email  
            }
        
            const responsedata = await getKYCList(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){

                setFormData( {[listName]: responsedata.respObject[listName]});
                setSetFetchStatus(true);
                console.log(`${compName}: Success on Fetch details. `);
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
        console.log(`${compName}: UseEffect[reloadEvent] initialising ...`);
        fetchData();   

    }, [reloadEvent]);


    const downloadLink = async (id) => {
        //e.preventDefault();
        clearMessage();

        //const selectedFile=e.target.value;
        if (id==='' || id === null) {
            alert('Please select a file.');
            return;
        }

        const existingRecord = formData[listName][id];

        const reqFormData = {
            email: userInfo?.email,                                                
            kyc_item: existingRecord
          };

        try {

            const responsedata = await downloadKYCfile( reqFormData);

            if( responsedata.responseCode === SUCCESS_CODE){  
                setSuccessMessage(responsedata.responseMessage);       

            }else{
                setErrorMessage("Error downloading file. " + responsedata.responseMessage);
            }
            
            
        } catch (error) {
            console.error('Error downloading file:', error);
            setErrorMessage('Error downloading file. Please try again.');
        }
    };

    const approval = async (id,actionValue) => {
        
        clearMessage();            

        if(!userInfo?.email){
            setErrorMessage("User should be logged in to perform this action!!");
            return;
        }
       
        const existingRecord = formData[listName][id];

                
        const requestBody = {
            email:userInfo?.email ,
            user_email:userInfo?.email ,            
            kyc_item: existingRecord
        };

        const responsedata = await updateKYC(requestBody);            

        if( responsedata?.responseCode === SUCCESS_CODE){
            setSuccessMessage(responsedata.responseMessage);
        }else{
            setErrorMessage("Update failed. " + responsedata.responseMessage);
        }


    };

    const getHeadCells = [
        {
          id: 'document_type',
          numeric: false,
          disablePadding: false,
          label: 'Document Type',
        },
        {
          id: 'document_name',
          numeric: false,
          disablePadding: false,
          label: 'Document Name',
        },
        {
          id: 'status',
          numeric: false,
          disablePadding: false,
          label: 'Status',
        },
        {
          id: 'actions',
          numeric: false,
          disablePadding: false,
          label: 'Actions',
        },
    ];  

    const tableName='KYC List';
    const tableDescription='List of updloaded KYC documents';
      
  
  return (
    <>    
    {console.log(compName+': Rendering : ',formData[listName])}
           

        <Card component="section" type="section">
          
          <CardHeader title={`${tableName}`} subtitle={`${tableDescription}`}>
                <Stack direction="row">
                        <IconButton size="medium" title='Refresh' onClick={reload}>
                            <SyncIcon fontSize="inherit" />
                        </IconButton>
                    </Stack>
          </CardHeader>

          {
          (formData[listName])?(
            <>
                <DataTable
                    {...props}
                    headCells={getHeadCells}
                    rows={formData[listName].slice(0, 27)}
                    emptyRowsHeight={{ default: 66.8, dense: 46.8 }}
                    render={(row,index) => (
                    <TableRow hover tabIndex={-1} key={row.id}>
                        
                        <TableCell>
                            {documentTypes.find(option => option.code === row.document_type)?.displayValue}
                        </TableCell>

                        <TableCell align="left">
                            <a onClick={() => downloadLink(index)}>{row.document_name}</a>
                        </TableCell>

                        <TableCell align="left">                  
                            {DocumentStatus_DDOptions.find(option => option.code === row.status)?.displayValue}              
                        </TableCell>

                        <TableCell align="left">
                            <Tooltip title="View the document" arrow>
                                <IconButton aria-label="edit" color="info" size="small" sx={{ fontSize: 2 }}
                                onClick={() => downloadLink(index)}
                                >
                                <DownloadForOfflineIcon fontSize="medium" />
                                </IconButton>
                            </Tooltip>

                        </TableCell>


                    </TableRow>
                    )}
                />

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
       




        </Card>



    </>
  );
};

export default KYCList;
