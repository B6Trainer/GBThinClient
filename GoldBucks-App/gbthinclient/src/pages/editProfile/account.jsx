import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'

import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Switch from '@mui/material/Switch';

import EditIcon from '@mui/icons-material/Edit';
import AccountBoxOutlinedIcon from '@mui/icons-material/AccountBoxOutlined';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import EmailIcon from '@mui/icons-material/Email';
import BadgeIcon from '@mui/icons-material/Badge';

import CardHeader from '@basecomponents/cardHeader';

import avatar from '@/assets/images/avatars/avatar_13.jpg';
import Profile from './profile';
import UserAPI from '@/appcomponents/components/api/userapi';
import {SUCCESS_CODE} from '@appcomponents/utils/errorcodes.jsx';
import { ERROR_TOAST, SUCCESS_TOAST, WARNING_TOAST } from '@/appcomponents/components/utils/constants';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import StandardImageList from '@/utils/elements/StanadardImageList';
import Basemodal from '@/utils/elements/basemodal';
import {AVATAR_LIST} from '@/utils/elements/ElementsConstants';


const compName='Account';
function Account() {

	
	const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
	
	const displayToastMessage = (variant, message) => {
		if(variant==null){
			setVariant('');
			setToastMessage('');				  
		}else{
			setVariant(variant);
			setToastMessage(message);
		}
	  setToggleMessage(!toggleMessage);
	};
	

	return (
		<>
			<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
			<Stack spacing={6}>
				<GeneralSettingsSection displayToastMessage={displayToastMessage} />
				{/* <Profile/> */}

			</Stack>
		</>

	);
}



function GeneralSettingsSection(props) {

    const userInfo = useSelector(state => state.userReducer.userSD);
	const displayToastMessage=props.displayToastMessage;
	const {updateUserAccount , getUserAccount} = UserAPI();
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

	const selectAvatar = (avatar) => {        
        saveFormData('avatar',avatar)        
    };

	
    const fetchData = async () => {

		if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email,
                user_email:userInfo?.email  
            }
        
            const responsedata = await getUserAccount(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
			
                setFormData( responsedata.respObject.user_acc);
				if(!responsedata.respObject.user_acc?.avatar){
					selectAvatar('avatar1');//Set default Avatar
				}
				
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

	const UpdateUserAccount = async (e) => {
      
        e.preventDefault();

        try {

			displayToastMessage(null,null);//Clearing old messages     

            const userData = formData;

			if(!userData?.nickname || userData?.nickname == null || userData?.nickname == ''){
				displayToastMessage(ERROR_TOAST,'User Name cannot be empty'); 
				return;
			}
            
			var requestBody ={ 
                email:userInfo?.email,
                user_email:userInfo?.email,
				nickname:userData?.nickname,
				avatar:userData?.avatar
            }
           
            const responsedata = await updateUserAccount(requestBody);            

            if( responsedata.responseCode === SUCCESS_CODE){
                //setSuccessMessage(responsedata.responseMessage);
				displayToastMessage(SUCCESS_TOAST,`Account detail updated.`);

            }else{                
				displayToastMessage(ERROR_TOAST,`Unable to update Account. ${responsedata.responseMessage}:`);
            }
            

        } catch (error) {            
			displayToastMessage(ERROR_TOAST,`Unexpected error - Account detail update failed.`);
            console.error(compName+': Error while Account detail update:', error);

        }
    };

	useEffect(() => {
        console.log(compName+": Use effect[] initialising profile dashboard");
        fetchData();   

    }, []);

	
    const [displayStatus, setDisplayStatus] = useState(false);

	const openModal = async () => {    		
		setDisplayStatus(true);    
	}

	
	const closeModal = (updated) => {
    
		setDisplayStatus(false);

		if(updated){
		//	  fetchData();  
		}
		
	
	};

	return (
		<>
		{console.log(compName+': Rendering : ',formData)}
		{console.log(compName+': Rendering2 : ',
			AVATAR_LIST.find((obj) => obj.title === formData?.avatar)?.img	
		)}
		<Card type="section">
			<CardHeader title="General Settings" />
			<Stack spacing={6}>
				<Stack direction="row" spacing={6} alignItems="center" justifyContent="center">
					<Avatar
						alt="My Avatar"
						src={AVATAR_LIST.find((obj) => obj.title === formData?.avatar)?.img}
						sx={{
							width: 150,
							height: 150,
							border: 3,
							borderColor: 'primary.light',
							borderStyle: 'dotted',
							boxShadow: (theme) =>
								`0px 0px 0px 4px ${theme.palette.background.paper} ,0px 0px 0px 6px ${theme.palette.primary[300]}`,
						}}
					/>
					<div>

						<Button disableElevation size="medium" variant="contained" endIcon={<AccountBoxOutlinedIcon />} onClick={openModal}>
							Change Avatar
						</Button>
						<Typography variant="caption" display="block">
							<ErrorOutlineIcon fontSize="small" />
							New avatars comming soon...
						</Typography>
					</div>
				</Stack>
				<Divider />
				<form onSubmit={() => {}}>
					<Grid container rowSpacing={2} columnSpacing={4}>

						<Grid item xs={12} sm={6} md={6}>
							
							<Typography variant="subtitle1" display="block">
							<EmailIcon size='small' color='primary'/>{`  Account Email : ${formData?.email}`}
							</Typography>

						</Grid>
						<Grid item xs={12} sm={6} md={6}>
						
							<Typography variant="subtitle1" display="block">
							<BadgeIcon size='small' text='Hello' color='primary'/>{`  Account Id : ${formData?.id}`}
							</Typography>
						</Grid>

						<Grid item xs={12} sm={6} md={6}>
						
							<Typography variant="subtitle1" display="block">
							<BadgeIcon size='small' color='primary'/>{`  Account Manager : ${formData?.account_manager_id}`}
							</Typography>
						</Grid>

						<Grid item xs={12} sm={6} md={6}>
							<TextField label="Nick Name" variant="outlined" fullWidth name='nickname'
								helperText="Your account is visible to public only by Nick Name"
								value={formData?.nickname || ''} onChange={handleFieldChange}
							/>							
						</Grid>

						

						<Grid item xs={12} sm={12} md={12}>
							<Button
								disableElevation
								variant="contained"
								endIcon={<EditIcon />}
								sx={{
									float: 'right',
								}}
								onClick={UpdateUserAccount}
							>
								Update Account
							</Button>
						</Grid>
					</Grid>
				</form>
			</Stack>
		</Card>
		
			{displayStatus && (

				<Basemodal             
					modalContent={ 					
						<StandardImageList selectAvatar={selectAvatar} closeFunction={closeModal}	/>									
					}
					modalTitle={'Select your Avatar'}
					closeFunction={closeModal}									
				/>

				)}
		</>

	);
}



export default Account;
