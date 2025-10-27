import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes.jsx';
//import MessageDisplay from '../common/messagedisplay.jsx';
import UserAPI from '@/appcomponents/components/api/userapi.jsx';
import { ArrowClockwise, Check2Square, Upload, XSquareFill, ArrowsFullscreen } from 'react-bootstrap-icons';

import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants.jsx';

import { documentTypes,DocumentStatus_DDOptions } from '@/appcomponents/components/common/config.jsx';
import DocumentStatusDropDown from '@/appcomponents/components/utils/documentstatusdropdown.jsx';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import CardHeader from '@basecomponents/cardHeader';
import DataTable from '@basecomponents/dataTable';
import { Alert, Stack, Typography } from '@mui/material';

import { IconButton, Tooltip } from '@mui/material';
import SyncIcon from '@mui/icons-material/Sync';
import LinearProgress from '@mui/material/LinearProgress';

import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import DownloadForOfflineIcon from '@mui/icons-material/DownloadForOffline';
import CancelIcon from '@mui/icons-material/Cancel';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import UpgradeIcon from '@mui/icons-material/Upgrade';
import VisibilityIcon from '@mui/icons-material/Visibility';

const compName='KYCListAd'
const KYCListAd = (props) => {
    
    const userInfo = useSelector(state => state.userReducer.userSD)
    const acceptedFileFormat='.pdf,.jpg';  
    const listName='kyc_item_list';
    const displayToastMessage=props.displayToastMessage;

    const {uploadKYCfile,downloadKYCfile,getAllKYCList,updateKYC} = UserAPI();


    const [reloadEvent, setReloadEvent] = useState(props.reloadEvent);
    
    const [fetchStatus, setSetFetchStatus] = useState(false);
    const [loading, setLoading] = useState(false);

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

        setLoading(true);
        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email,
                user_email:userInfo?.email  
            }
        
            const responsedata = await getAllKYCList(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){

                setFormData( {[listName]: responsedata.respObject[listName]});
                setSetFetchStatus(true);
                console.log(`${compName}: Success on Fetch details. `);
            }
            else{
                displayToastMessage(ERROR_TOAST,'Unable to fetch KYC list');    
                console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
            }

        }else{
            setSetFetchStatus(false);
            displayToastMessage(ERROR_TOAST,'Unable to fetch KYC list');                
            console.error(`${compName}: Unable to fetch details. `);
        }
        setLoading(false);
       

    }
    
    const reload = async () => {
        displayToastMessage(null,null);    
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
        
        displayToastMessage(null,null);    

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
                
                displayToastMessage(SUCCESS_TOAST,'KYC document downloaded successfully');    
            }else{
                
                displayToastMessage(ERROR_TOAST,"Error downloading file. " + responsedata.responseMessage);    
            }
            
            
        } catch (error) {
            console.error('Error downloading file:', error);            
            displayToastMessage(ERROR_TOAST,"Error downloading file. Please try again. ");    
        }
    };

    const approval = async (id,actionValue) => {
        

        if(!userInfo?.email){            
            displayToastMessage(ERROR_TOAST,'User should be logged in to perform this action!!');    
            return;
        }
       
        setLoading(true);
        const existingRecord = formData[listName][id];

                
        const requestBody = {
            email:userInfo?.email ,
            user_email:userInfo?.email ,            
            kyc_item: existingRecord
        };

        const responsedata = await updateKYC(requestBody);            

        if( responsedata?.responseCode === SUCCESS_CODE){
            
            displayToastMessage(SUCCESS_TOAST,`${existingRecord.document_name} - KYC update successful!'`);  
            
        }else{            
            displayToastMessage(ERROR_TOAST,'KYC update failed!');  
        }

        setLoading(false);

    };

    const getHeadCells = [
        {
            id: 'document_id',
            numeric: false,
            disablePadding: false,
            label: 'Document Id',
          },
        {
            id: 'email',
            numeric: false,
            disablePadding: false,
            label: 'Email',
          },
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

        {loading &&  <LinearProgress color={'primary'} />}

        {
            (formData[listName])?(
                <>
                    <DataTable
                        {...props}
                        headCells={getHeadCells}
                        rows={formData[listName]}
                        emptyRowsHeight={{ default: 66.8, dense: 46.8 }}
                        render={(row,index) => (
                        <TableRow hover tabIndex={-1} key={row.id}>
                            
                            <TableCell align="left" onClick={() => downloadLink(index)}>
                                <Stack direction="row">
                                    <IconButton size="small" title='Refresh'>
                                        <VisibilityIcon fontSize='small' color="info"/>
                                        <Typography ml={1} textAlign="center" color='primary' variant="body2">{ row.id}</Typography>
                                    </IconButton>                                    
                                    
                                </Stack>
                             
                                
                            </TableCell>

                            <TableCell align="left">
                                <a >{row.user_email}</a>
                            </TableCell>

                            <TableCell>
                                {documentTypes.find(option => option.code === row.document_type)?.displayValue}
                            </TableCell>

                            <TableCell align="left">
                                <a onClick={() => downloadLink(index)}>{row.document_name}</a>
                            </TableCell>

                            <TableCell align="left">                  
                                {/* {DocumentStatus_DDOptions.find(option => option.code === row.status)?.displayValue}     */}
                                <DocumentStatusDropDown id={index} ddName={"status"} 
                                                    selectedValue={row.status} 
                                                    onChange={onDDChange}
                                                    />          
                            </TableCell>

                            <TableCell align="left">
                                <Tooltip title="View the document" arrow>
                                    <IconButton aria-label="edit" color="info" size="small" sx={{ fontSize: 2 }}
                                        onClick={() => downloadLink(index)}>
                                    <DownloadForOfflineIcon fontSize="medium" />
                                    </IconButton>
                                </Tooltip>

                                {                                                
                                    (() => {
                                        if (row?.status === 'E') {
                                            return (
                                                <Tooltip title="Update" arrow>
                                                    <IconButton aria-label="edit" color="info" size="small" sx={{ fontSize: 2 }}
                                                        onClick={() => approval(index,'U')}>
                                                    <UpgradeIcon fontSize="medium" />
                                                    </IconButton>
                                                </Tooltip>
                                                
                                            );
                                        } else if (row?.status === 'P') {
                                            return (
                                                <>
                                                    {/* <Tooltip title="Approve" arrow>
                                                        <IconButton aria-label="edit" color="info" size="small" sx={{ fontSize: 2 }}
                                                            onClick={() => approval(index,'A')}>
                                                            <CheckCircleIcon fontSize="medium" />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Reject" arrow>
                                                        <IconButton aria-label="edit" color="info" size="small" sx={{ fontSize: 2 }}
                                                            onClick={() => approval(index,'R')}>
                                                            <CancelIcon fontSize="medium" />
                                                        </IconButton>
                                                    </Tooltip> */}
                                                <Tooltip title="Update" arrow>
                                                    <IconButton aria-label="edit" color="info" size="small" sx={{ fontSize: 2 }}
                                                        onClick={() => approval(index,'U')}>
                                                    <UpgradeIcon fontSize="medium" />
                                                    </IconButton>
                                                </Tooltip>
                                                
                                                </>

                                            );
                                        } else {
                                            return (
                                                <>
                                                    <Tooltip title="Update" arrow>
                                                      <IconButton aria-label="edit" color="info" size="small" sx={{ fontSize: 2 }}
                                                        onClick={() => approval(index,'U')}
                                                        >
                                                         <UpgradeIcon fontSize="medium" />
                                                      </IconButton>
                                                    </Tooltip>                                                            
                                                </>
                                            );
                                        }
                                    })()
                                }  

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

export default KYCListAd;
