import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'

import AdminAPI from '../api/adminapi';
import ToastDisplay from '@appcomponents/common/toastdisplay';
import { ERROR_TOAST,SUCCESS_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import PageHeaderSection from './pageheadersection.jsx';

import { SUCCESS_CODE } from '../utils/errorcodes';
import { XSquareFill, Upload,ToggleOff, ToggleOn} from 'react-bootstrap-icons'


import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';


import CardHeader from '@basecomponents/cardHeader';
import IconButton from '@mui/material/IconButton';
import SyncIcon from '@mui/icons-material/Sync';


const compName='UserRolesModal';
const UserRolesModal = (props ) => {

  const userInfo = useSelector(state => state.userReducer.userSD)   
  const email = userInfo?.email;
  const editable=(props?.editable)?props?.editable:true;

  const modalTitle='User Roles Management';

  const closeFunction=props.closeFunction;

  const all_roles_list = props.all_roles_list;
  
  const [roles_array, setRolesArray] = useState(props.selectedItem.roles_array);   
  const [selectedModelItem, setSelectedModelItem] = useState({... props.selectedItem});  
  const {updateUserRole} = AdminAPI();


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
  
  const [modelUpdated, setModelUpdated] = useState(false);

  
  
  useEffect(() => {
    
    console.log(compName+": Use effect[] initialising..");
  
  }, []);



  const closeModal = () => {
    closeFunction(modelUpdated);
  };



  const updateRole = async (e) => {

    e.preventDefault();


    var { name: rolename, value } = e.currentTarget;

    value = ( value === 'true')?'false':'true';//Toggle the value
    var boolvalue = ( value === 'true')?true:false;

    try {

            if(!rolename || rolename==''){
                //setErrorMessage("Invalid operation!!");
                displayToastMessage(ERROR_TOAST,"Invalid operation!!");
                return;
            }

            const roleUpdateDetails = {
                                email: email,
                                user_email: selectedModelItem.email,
                                rolename: rolename,
                                roletogglevalue: boolvalue
                                
                            };

            const responsedata = await updateUserRole( roleUpdateDetails);

            if( responsedata.responseCode === SUCCESS_CODE){
                //setSuccessMessage(responsedata.responseMessage);   
                displayToastMessage(SUCCESS_TOAST,responsedata.responseMessage);            
                setRolesArray(responsedata.respObject.roles_array);       
                props.selectedItem.roles_array=  responsedata.respObject.roles_array;   
            }else{
               // setErrorMessage(`Role update failed for role: ${rolename}! ` + responsedata.responseMessage);
                displayToastMessage(ERROR_TOAST,`Role update failed for role: ${rolename}! ` + responsedata.responseMessage);
            }

        } catch (error) {
            //setErrorMessage("Unexpected error - Role update failed. ");
            displayToastMessage(ERROR_TOAST,"Unexpected error - Role update failed. ");
            console.error(compName+' Error while Role update :', error);

        }
  }
  

  return (
    <>
        {console.log(compName+': Rendering..: ',selectedModelItem)}
        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
        <Card >

            <CardHeader title={`User Name - ${props.selectedItem?.firstname} ${props.selectedItem?.lastname} `} >

            
            </CardHeader >
            <Stack direction="row">
                    <Typography variant="inherit">
                      Email: {props.selectedItem.email}
                    </Typography>
            </Stack>

        
        </Card>

            <div className="table-responsive">    
              <table className="table table-striped table-hover table-borderless table-sm ">

              <thead className="table-dark">
                <tr>          
                    <th scope="col">Role</th>                                      
                    <th scope="col">Status</th>
                    <th scope="col">Action</th>
                </tr>
              </thead>

              <tbody className="table-group-divider">
              {all_roles_list.map((listItem,index) => (
                          
                          <tr  key={listItem}>
                          <td>
                            
                              
                                  <div className="col-md-6">
                                      <div className="form-group">                                                
                                          <p>{listItem} </p> 
                                      </div>
                                  </div>


                              
                          </td>

                          <td>
                          <div className="col-md-6">
                                          <p 
                                            style={{
                                              color: roles_array.includes(listItem) ? 'green' : 'red'

                                            }}
                                          >{roles_array.includes(listItem) ? 'Enabled' : ' Disabled'}</p>
                                  </div>
                          </td>

                          <td>
                                <div className="col-md-2">
                                  <button name={listItem} 
                                                  onClick={updateRole} 
                                                  value={roles_array.includes(listItem)}
                                                  style={{
                                                      color: roles_array.includes(listItem) ? 'green' : 'red',
                                                      backgroundColor: 'white',
                                                      borderBlockColor: 'white'
                                                    }}
                                                  >
                                              {roles_array.includes(listItem) ? 
                                                          <ToggleOn color='Green' /> : <ToggleOff color='red' />}
                                          </button>

                                  </div>
                          </td>

                          </tr>
                      ))
            }


              </tbody>

              </table>
            </div>


            


     

        
    </>
  );
}

export default UserRolesModal;
