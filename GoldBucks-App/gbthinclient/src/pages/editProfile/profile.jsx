import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux';

import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';

import EditIcon from '@mui/icons-material/Edit';
import CardHeader from '@basecomponents/cardHeader';
import IconButton from '@mui/material/IconButton';
import SyncIcon from '@mui/icons-material/Sync';

import UserAPI from '@/appcomponents/components/api/userapi.jsx';
import {SUCCESS_CODE} from '@appcomponents/utils/errorcodes.jsx';
import { ERROR_TOAST, SUCCESS_TOAST, WARNING_TOAST } from '@/appcomponents/components/utils/constants';
import ISDSelect from '@/utils/elements/ISDSelect';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import CountrySelect from '@/utils/elements/CountrySelect';

const compName='Profile';
function Profile() {

	const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
  
	const clearMessage = () => {
	  setToastMessage('');
	  setVariant('');
	};
	
	const displayToastMessage = (variant, message) => {
	  setVariant(variant);
	  setToastMessage(message);
	  setToggleMessage(!toggleMessage);
	};
	

	return (
		<>
		<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
		<Stack spacing={6}>
			<ProfileSection displayToastMessage={displayToastMessage} clearMessage={clearMessage} />
		</Stack>
		</>
	);
}

function ProfileSection(props) {

  const userInfo = useSelector(state => state.userReducer.userSD)
  
  const displayToastMessage=props.displayToastMessage;
  const clearMessage=props.clearMessage;
 
  const {getUserPD ,updateUserPD} = UserAPI();

  const [fetchStatus, setSetFetchStatus] = useState(false);

  const [formData, setFormData] = useState({});



	const saveFormData = ( name, value) => {
		console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
		setFormData((prevSelItem) => ({
		...prevSelItem,[name]: value,
		})); 
	};


    const handleFieldChange = (e) => {
        const { name, value } = e.target;    
        saveFormData(name,value)        
    };

	const handleNumberChange = (e) => {
        const { name, value } = e.target;    
		if (/^\d*$/.test(value)) {
			saveFormData(name,value);   
		}else{
			displayToastMessage(WARNING_TOAST,`This field accepts only positive numbers.`);
		}
     
    };

	const handleDDSelectChange = ( name, code, displayValue ) => {
        
        saveFormData(name,code)        
    };

  
    const UpdatePersonalDetails = async (e) => {
      
        e.preventDefault();

        try {

            clearMessage();            

            const userData = formData;
            if(userData.firstname =='' ){                
				displayToastMessage(ERROR_TOAST,`First Name is mandatory!`);
                return;
            }
            if( userData.lastname=='' ){                
				displayToastMessage(ERROR_TOAST,`Last Name is mandatory!`);
                return;
            }

			var requestBody ={ 
                email:userInfo?.email,
                user_email:userInfo?.email,
				user_pd:userData
            }
           
            const responsedata = await updateUserPD(requestBody);            

            if( responsedata.responseCode === SUCCESS_CODE){
                //setSuccessMessage(responsedata.responseMessage);
				displayToastMessage(SUCCESS_TOAST,`Personal detail updated.`);

            }else{                
				displayToastMessage(ERROR_TOAST,`Unable to update. ${responsedata.responseMessage}:`);
            }
            

        } catch (error) {            
			displayToastMessage(ERROR_TOAST,`Unexpected error - personal detail update failed.`);
            console.error(compName+': Error while personal detail update:', error);

        }
    };

    const fetchData = async () => {


        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email,
                user_email:userInfo?.email  
            }
        
            const responsedata = await getUserPD(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){

                setFormData( responsedata.respObject.user_pd);
				// setFormData(prevFormData => ({
				// 		...prevFormData,
				// 		[USERDATA]: responsedata.respObject.user_pd
				// 	}));
				setSetFetchStatus(true);
                console.log(`${compName}: Success on Fetch details. `);
            }
            else{
				displayToastMessage(ERROR_TOAST,`Unable to fetch details. ${responsedata.responseMessage}:`);
           		console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
            }


        }else{
            setSetFetchStatus(false);            
			displayToastMessage(ERROR_TOAST,`Unable to fetch details. User not logged in`);
            console.error(compName+": Unable to fetch profile details. ");
        }
       
    }

    
    useEffect(() => {
        console.log(compName+": Use effect[] initialising profile dashboard");
        fetchData();   

    }, []);

	useEffect(() => {
        console.log(compName+": Use effect[fetchStatus] initialising profile dashboard");


    }, [fetchStatus]);

	const reload = async () => {
        clearMessage(); 
        fetchData();         
    };


	return (

		<>
		    {console.log(compName+': Rendering : ',formData)}
			<Card type="section">

			<CardHeader title={`Profile Information - ${formData?.firstname || ''} ${formData?.lastname || ''} `} >
					<Stack direction="row">

						<IconButton size="medium" title='Refresh' onClick={reload}>
							<SyncIcon fontSize="inherit" />
						</IconButton>
					</Stack>
         
        	</CardHeader >
			
			<Stack spacing={6}>
				
				<form onSubmit={() => {}}>
					<Grid container spacing={3}>
						<Grid item xs={12} sm={6} md={6}>							
							<TextField label="First Name " variant="outlined"  name='firstname' size='small' fullWidth                      
                  				onChange={handleFieldChange} value={formData?.firstname || ''}  autoComplete="off"/>
						</Grid>
						<Grid item xs={12} sm={6} md={6}>
						<TextField label="Last Name " variant="outlined"  name='lastname' size='small' fullWidth                      
                  				onChange={handleFieldChange} value={formData?.lastname || ''}  autoComplete="off"/>
						</Grid>
						<Grid item xs={12} sm={6} md={6}>							
								<ISDSelect Id={'isdcode'} DefaultValue={formData?.isdcode}
											OnOptionSelect={handleDDSelectChange}/>
						</Grid>

						<Grid item xs={12} sm={6} md={6}>
							
							<TextField label="Phone Number" variant="outlined"  name='mobile' size='small' fullWidth                      
                  				onChange={handleNumberChange} value={formData?.mobile || ''}  autoComplete="off"
								inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}/>
						</Grid>

						

						<Grid item xs={12} sm={6} md={6}>
							<CountrySelect Id={'country'} DefaultValue={formData?.country}
											OnOptionSelect={handleDDSelectChange}/>
						</Grid>
						


						<Grid item xs={12} sm={12} md={12}>
							<Button disableElevation variant="contained"
								endIcon={<EditIcon />}
								sx={{float: 'right',}}
								onClick={UpdatePersonalDetails}
							>
								Update Profile
							</Button>
						</Grid>
					</Grid>
				</form>
			</Stack>
		</Card>
		</>

	);
}

export default Profile;
