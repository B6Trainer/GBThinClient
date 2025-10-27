import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'
import AdminAPI from '../api/adminapi.jsx';
import { SUCCESS_CODE } from '../utils/errorcodes.jsx';


import UserRolesModal from './userrolesmodal.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay';
import { ERROR_TOAST,SUCCESS_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import PageHeaderSection from './pageheadersection.jsx';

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

import EditIcon from '@mui/icons-material/Edit';


import SyncIcon from '@mui/icons-material/Sync';
import EngineeringIcon from '@mui/icons-material/Engineering';
import { IconButton, Tooltip } from '@mui/material';
import Basemodal from '@/utils/elements/basemodal.jsx';
import Security from '@/pages/editProfile/security.jsx';
import KeyIcon from '@mui/icons-material/Key';
import LinearProgress from '@mui/material/LinearProgress';


const compName='UserList';
const UserList = () => {

    const userInfo = useSelector(state => state.userReducer.userSD)    
    const {updateUserList,getUserList} = AdminAPI();

    //List configs
    const emptyRecord ={"id":null,"firstname":null,"lastname":null,"email":null,"nickname":null,"mobile":null,"country":null, 'new':true};
    const addNewRecordCaption=' Add New user';
    const endOfListCaption='End of user list';
    const listName='user_list';
    const all_roles_list='all_roles_list';

    const [displayStatus, setDisplayStatus] = useState(false);
    const [loading, setLoading] = useState(false);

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
    
    
    const [formData, setFormData] = useState({  });

    const saveFormData = ( id, name, value) => {

        const existingRecord = formData[listName][id];
        const existingValue=existingRecord[name];
        if(existingValue!== value){            
            console.log(`${compName}: Saving Formdata -- Id:'${id}' Name:'${name}' Value:'${value}' `);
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

    const addNewItem = async () => {
        
        var id=formData[listName].length;

        const updatedList = [...formData[listName]];
        updatedList[id] = emptyRecord;

        setFormData(prevFormData => ({
            ...prevFormData,
            [listName]: updatedList
        }));
    }

    const removeItem = async (itemId) => {
        
        var modifyList=formData[listName];
        modifyList.splice(itemId,1);

        setFormData(prevFormData => ({
            ...prevFormData,
            [listName]: modifyList
        }));
    }

    const onListElementChange = (event) => {
        var {value, id , name}= event.target;
        saveFormData( id,name,value); 
    };

    
    const onListDDElementChange = (target) => {
        var {id,name,value,code}= target;
        saveFormData( id,name,value); 
    };

  
    const updateData = async (e) => {
      
        e.preventDefault();

        try {

            clearMessage();            

            if(!userInfo?.email){
                setErrorMessage("User should be logged in to perform this action!!");
                return;
            }

            const userListUpdRequest = {
                                            email:userInfo?.email ,
                                            [listName]: formData[listName]
                                        };
   

           const responsedata = await updateUserList(userListUpdRequest);            

            if( responsedata?.responseCode === SUCCESS_CODE){
                
                setFormData(prevFormData => ({
                    ...prevFormData,
                    [listName]: responsedata.respObject[listName]
                }));
                setSuccessMessage(responsedata.responseMessage);

            }else{
                setErrorMessage("Update failed. " + responsedata.responseMessage);
            }
            

        } catch (error) {
            setErrorMessage("Unexpected error - User List detail update failed. ");
            console.error(`${compName}: Error while User List detail update:`, error);

        }
    };

    const fetchData = async () => {

        setLoading(true);
        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email 
            }
        
            const responsedata = await getUserList(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
                setFormData(prevFormData => ({
                    ...prevFormData,
                    [listName]: responsedata.respObject[listName],
                    [all_roles_list]: responsedata.respObject[all_roles_list],
                }));
                
                setDisplayStatus(true);
                console.log(`${compName}: Success on User List details. `);
            }
            else{
            console.error(`${compName}: Unable to fetch User List details. ` + responsedata.responseMessage);
            }

        }else{
            setDisplayStatus(false);
           // setErrorMessage("Unable to fetch profile details. ");
            console.error(`${compName}: Unable to fetch User list details. `);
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

  //Modal Methods
  
  const [selectedItem, setSelectedItem] = useState(null);
  const [displayModel, setDisplayModel] = useState(false);
  const [displayCPModel, setDisplayCPModel] = useState(false);

  const openModal = async (selectedItem) => {    
    setSelectedItem(selectedItem);       
    setDisplayModel(true);    
  }

  const openCPModal = async (selectedItem) => {    
    setSelectedItem(selectedItem);       
    setDisplayCPModel(true);    
  }

  const closeModal = (updated) => {
    
    setDisplayModel(false);
    setDisplayCPModel(false);
    displayToastMessage(null,null)
    setSelectedItem(null);  
    if(updated){
      fetchData();  
    }
    

  };




  const pageName='User Account List';
  return (
    <>
    {/* <!-- User list Start --> */}
    {console.log(`${compName}: Rendering ... `,formData)}
    <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
    <PageHeaderSection PageName={pageName}/>

    {loading &&  <LinearProgress color={'primary'} />}
    {displayStatus && 
        <>    
             <DataTableSection tableName={'User Account List'} tableDescription={'List of all user accounts'}
                      dataList={formData[listName]}  reload={reload} rolesList={formData[all_roles_list]}/>
        </>
    }


    {/* <!--  End --> */}



    </>
  );
};

const getHeadCells = [
    {
      id: 'user_id',
      numeric: false,
      disablePadding: false,
      label: 'User Id',
    },
    {
      id: 'email',
      numeric: false,
      disablePadding: false,
      label: 'Email',
    },
    {
      id: 'user_name',
      numeric: false,
      disablePadding: false,
      label: 'User Name',
    },

      {
        id: 'sponsor_id',
        numeric: false,
        disablePadding: false,
        label: 'Sponsor Id',
      },
      {
        id: 'account_manager_id',
        numeric: false,
        disablePadding: false,
        label: 'Account Manager Id',
      },
      {
        id: 'actions',
        numeric: false,
        disablePadding: false,
        label: 'Actions',
      },
  ];  

function DataTableSection({ tableName,tableDescription, dataList, reload,rolesList,props }) {

  //Modal Methods  
  const [selectedItem, setSelectedItem] = useState(null);
  const [displayModel, setDisplayModel] = useState(false);
  const [displayCPModel, setDisplayCPModel] = useState(false);

  const openModal = async (selectedItem) => {    
    setSelectedItem(selectedItem);       
    setDisplayModel(true);    
  }

  const openCPModal = async (selectedItem) => {    
    setSelectedItem(selectedItem);       
    setDisplayCPModel(true);    
  }

  const closeModal = (updated) => {
    
    setDisplayModel(false);
    setDisplayCPModel(false);
    //displayToastMessage(null,null);
    setSelectedItem(null);  
    if(updated){
      fetchData();  
    }
    

  };

    return (
        <>
        <Card component="section" type="section">
            <CardHeader title={`${tableName}`} subtitle={`${tableDescription}`}  >
                <Stack direction="row">
                    <IconButton size="medium" title='Refresh' onClick={reload}>
                        <SyncIcon fontSize="inherit" />
                    </IconButton>
                </Stack>
            </CardHeader>

            <DataTable
            {...props}
            headCells={getHeadCells}
            rows={dataList}
            emptyRowsHeight={{ default: 66.8, dense: 46.8 }}
            render={(row) => (
                <TableRow hover tabIndex={-1} key={row.id}>
                    <TableCell>{row.id}</TableCell>
                    <TableCell>{row.email}</TableCell>
                    <TableCell>{row.nickname}</TableCell>
                    <TableCell>{row.sponsor_id}</TableCell>
                    <TableCell>{row.account_manager_id}</TableCell>                    
                    <TableCell>
                        <Tooltip title="Update Role" arrow>
                                <IconButton
                                    aria-label="edit"
                                    color="info"
                                    size="small"
                                    sx={{ fontSize: 2 }}                                    
                                    onClick={() => openModal(row)}
                                >
                                    <EngineeringIcon fontSize="medium" />
                                </IconButton>
                        </Tooltip>
                        <Tooltip title="Update Password" arrow>
                                <IconButton
                                    aria-label="edit"
                                    color="info"
                                    size="small"
                                    sx={{ fontSize: 2 }}                                    
                                    onClick={() => openCPModal(row)}
                                >
                                    <KeyIcon fontSize="medium" />
                                </IconButton>
                        </Tooltip>
                    </TableCell>

                </TableRow>

            )}
            />
        </Card>

        {displayModel && (

                <Basemodal             
                    modalContent={ 
                    
                        <UserRolesModal  all_roles_list={rolesList} 
                            selectedItem={selectedItem} closeFunction={closeModal} 
                            editable={true}/>
                                    
                    }
                    modalTitle={'Update User roles'}
                    closeFunction={closeModal}
                                    
                />

        )}

        {displayCPModel && (

                <Basemodal             
                    modalContent={ 
                    
                        <Security 
                                selectedItem={selectedItem} closeFunction={closeModal} 
                                editable={true} userEmail={selectedItem?.email}/>

                                    
                    }
                    modalTitle={'Update User Password'}
                    closeFunction={closeModal}
                                    
                />
        )}   
                

        
        </>

    );
  }

export default UserList;
