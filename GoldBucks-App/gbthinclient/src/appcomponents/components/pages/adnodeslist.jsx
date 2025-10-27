import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import MatrixAdminAPI from '../api/matrixadminapi.jsx';
import { SUCCESS_CODE } from '../utils/errorcodes.jsx';

import ToastDisplay from '@appcomponents/common/toastdisplay';
import PageHeaderSection from './pageheadersection.jsx';

import CardHeader from '@basecomponents/cardHeader';
import DataTable from '@basecomponents/dataTable';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';


import Basemodal from '@/utils/elements/basemodal.jsx';
import EngineeringIcon from '@mui/icons-material/Engineering';
import SyncIcon from '@mui/icons-material/Sync';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { IconButton, Tooltip } from '@mui/material';
import LinearProgress from '@mui/material/LinearProgress';
import { matrixNodeStatus_DDOptions, matrixTopUpLevel_DDOptions } from '../signalsroom/matrix/matrixconfig.jsx';
import { copyToClipboard2 } from '../utils/util.jsx';
import { maskWalletAddress } from '../web3/web3util.jsx';
import ActivateNodeModal from './activatenodemodal.jsx';


const compName='AdNodesList';
const AdNodesList = () => {

    const userInfo = useSelector(state => state.userReducer.userSD)    

    const {getAllNodes} = MatrixAdminAPI();

    //List configs
    const emptyRecord ={"id":null,"firstname":null,"lastname":null,"email":null,"nickname":null,"mobile":null,"country":null, 'new':true};

    const listName='nodes_list';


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

  
    // const updateData = async (e) => {
      
    //     e.preventDefault();

    //     try {

    //         clearMessage();            

    //         if(!userInfo?.email){
    //             setErrorMessage("User should be logged in to perform this action!!");
    //             return;
    //         }

    //         const userListUpdRequest = {
    //                                         email:userInfo?.email ,
    //                                         [listName]: formData[listName]
    //                                     };
   

    //        const responsedata = await updateUserList(userListUpdRequest);            

    //         if( responsedata?.responseCode === SUCCESS_CODE){
                
    //             setFormData(prevFormData => ({
    //                 ...prevFormData,
    //                 [listName]: responsedata.respObject[listName]
    //             }));
    //             setSuccessMessage(responsedata.responseMessage);

    //         }else{
    //             setErrorMessage("Update failed. " + responsedata.responseMessage);
    //         }
            

    //     } catch (error) {
    //         setErrorMessage("Unexpected error - User List detail update failed. ");
    //         console.error(`${compName}: Error while User List detail update:`, error);

    //     }
    // };

    const fetchData = async () => {

        setLoading(true);
        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email 
            }
        
            const responsedata = await getAllNodes(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
                setFormData(prevFormData => ({
                    ...prevFormData,
                    [listName]: responsedata.respObject[listName],

                }));
                
                setDisplayStatus(true);
                console.log(`${compName}: Success on Nodes List details. `);
            }
            else{
            console.error(`${compName}: Unable to fetch Nodes List details. ` + responsedata.responseMessage);
            }

        }else{
            setDisplayStatus(false);
           // setErrorMessage("Unable to fetch profile details. ");
            console.error(`${compName}: Unable to fetch Nodes list details. `);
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







  const pageName='All Nodes List';
  return (
    <>
 
    {console.log(`${compName}: Rendering ... `,formData)}
    <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
    <PageHeaderSection PageName={pageName}/>

    {loading &&  <LinearProgress color={'primary'} />}
    {displayStatus && 
        <>    
             <DataTableSection tableName={'Nodes List'} tableDescription={'List of all Nodes'}
                      dataList={formData[listName]}  reload={reload} />
        </>
    }


    {/* <!--  End --> */}



    </>
  );
};

const getHeadCells = [
    {
      id: 'node_id',
      numeric: false,
      disablePadding: false,
      label: 'Node Id',
    },

    {
      id: 'node_wallet_address',
      numeric: false,
      disablePadding: false,
      label: 'Node Wallet Address',
    },

      {
        id: 'sponsor_id',
        numeric: false,
        disablePadding: false,
        label: 'Sponsor Id',
      },
      {
        id: 'parent_node_id',
        numeric: false,
        disablePadding: false,
        label: 'Parent Node Id',
      },
      {
        id: 'direct_matrix',
        numeric: false,
        disablePadding: false,
        label: 'Direct Referrals',
      },
      {
        id: 'topup_level',
        numeric: false,
        disablePadding: false,
        label: 'Top Up Level',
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

function DataTableSection({ tableName,tableDescription, dataList, reload,props }) {

  //Modal Methods  
  const [selectedItem, setSelectedItem] = useState(null);
  const [displayModel, setDisplayModel] = useState(false);


  const openModal = async (selectedItem) => {    
    setSelectedItem(selectedItem);       
    setDisplayModel(true);    
  }



  const closeModal = (updated) => {
    
    setDisplayModel(false);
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

                    <TableCell onClick={() => openModal(row.id)} >           
                        <Stack direction="row">
                            <IconButton size="small" title='Refresh'>
                                <VisibilityIcon fontSize='small' color="info"/>
                                <Typography ml={1} textAlign="center" color='primary' variant="body2">
                                    { row.id}-{ row.name}
                                </Typography>
                            </IconButton>                    
                        </Stack>  
                    </TableCell>
                    {/* <TableCell>{row.name}</TableCell> */}
                    <TableCell onClick={() => copyToClipboard2(row?.node_wallet_address)} >           
                        
                                            
                                <Typography ml={1} textAlign="center" color='primary' variant="body2">
                                {maskWalletAddress(row?.node_wallet_address)}
                                </Typography>
                                
                            
                        
                    </TableCell>
                    {/* <TableCell>{maskWalletAddress(row.node_wallet_address)} </TableCell> */}

                    <TableCell onClick={() => openModal(row.sponsor_node_id)} >           
                        <Stack direction="row">
                            <IconButton size="small" title='Refresh'>
                                <VisibilityIcon fontSize='small' color="info"/>
                                <Typography ml={1} textAlign="center" color='primary' variant="body2">
                                    { row.sponsor_node_id}</Typography>
                            </IconButton>                    
                        </Stack>  
                    </TableCell>


                    <TableCell onClick={() => openModal(row.parent_node_id)} >           
                        <Stack direction="row">
                            <IconButton size="small" title='Refresh'>
                                <VisibilityIcon fontSize='small' color="info"/>
                                <Typography ml={1} textAlign="center" color='primary' variant="body2">
                                    { row.parent_node_id}</Typography>
                            </IconButton>                    
                        </Stack>  
                    </TableCell>


                    <TableCell>{row.direct_matrix}</TableCell>

                    <TableCell>
                    {matrixTopUpLevel_DDOptions.find(option => option.code === row?.topup_level)?.displayValue}
                    </TableCell>  

                    <TableCell>
                    {matrixNodeStatus_DDOptions.find(option => option.code === row?.status)?.displayValue}
                    </TableCell>  

                    <TableCell>
                        <Tooltip title="Update Role" arrow>
                                <IconButton
                                    aria-label="edit"
                                    color="info"
                                    size="small"
                                    sx={{ fontSize: 2 }}                                    
                                    onClick={() => openModal(row.id)}
                                >
                                    <EngineeringIcon fontSize="medium" />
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
                    
                            <ActivateNodeModal closeFunction={closeModal}                                       
                                              selectedItem={selectedItem} />
                                    
                    }
                    modalTitle={'Edit Node'}
                    closeFunction={closeModal}
                                    
                />

        )}


                

        
        </>

    );
  }

export default AdNodesList;
