import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'

import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes.jsx';
import UserAPI from '@/appcomponents/components/api/userapi.jsx';

import ToastDisplay from '@appcomponents/common/toastdisplay';
import BankAccountModal from './bankaccountmodal.jsx';

import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import SyncIcon from '@mui/icons-material/Sync';
import CheckIcon from '@mui/icons-material/Check';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import PostAddIcon from '@mui/icons-material/PostAdd';
import CardHeader from '@basecomponents/cardHeader';
import Basemodal from '@/utils/elements/basemodal.jsx';


const compName='BankAccounts';
const BankAccounts = () => {

    const userInfo = useSelector(state => state.userReducer.userSD)

    const {getBankAccountList,updBankAccount} = UserAPI();

    //List configs
    const pageName="Bank Accounts";
    const listName='bank_account_list';

    const [openCreateModal, setOpenCreateModal] = useState(false);  
    const [openWithdrawModal, setWithdrawModal] = useState(false);  
    const [selectedItem, setSelectedItem] = useState(null);

    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const clearMessage = () => {
        setErrorMessage('');
        setSuccessMessage('');
    };

    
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


    
    const [displayStatus, setDisplayStatus] = useState(false);
    
    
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


    const fetchData = async () => {

        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email,
                user_email:userInfo?.email,                
            }
        
            const responsedata = await getBankAccountList(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
                setFormData(prevFormData => ({
                    ...prevFormData,
                    [listName]: responsedata.respObject[listName]
                }));
                
                setDisplayStatus(true);
                console.log(`${compName}: Success on Fetch details. `);
            }
            else{
            console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
            }

        }else{
            setDisplayStatus(false);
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

    const create = async (e) => {
        e.preventDefault();    
        setOpenCreateModal(true);
    }

    const openItem = async (selItem) => {           
        setSelectedItem(selItem);
        setOpenCreateModal(true);
    }

    const closePopup = async () => {      
        setOpenCreateModal(false);
        setSelectedItem(null);
        setWithdrawModal(false);
        fetchData();
    }

    const openWithDrawScreen = async (selItem) => {           
        setSelectedItem(selItem);
        setWithdrawModal(true);
    }
    
  
  return (
    <>
    {/* <!-- My Bank Accounts Start --> */}
    {console.log(`${compName}: Rendering .... `,formData)}

    <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
    <Card type="section">
		<CardHeader title={pageName} >
            <Stack direction="row">
                <IconButton size="medium" title='Add new Bank Account' onClick={create}>
                    <PostAddIcon fontSize="inherit" />
                </IconButton>
                <IconButton size="medium" title='Refresh' onClick={reload}>
                    <SyncIcon fontSize="inherit" />
                </IconButton>
            </Stack>
         
        </CardHeader >

            {displayStatus && 

                <Grid container spacing={3} pt={1}>
                {/* // {plans.map((plan, i) => ( */}
                    {formData[listName].map((listItem,index) => (
                        <Grid item xs={12} sm={4} md={4} key={index}>
                            <BankAccountNewCard  selBankAccount={listItem} openItem={openItem}/>
                        </Grid>
                    ))}
                </Grid>
             
            }


	</Card>

   
    {/* Create/Open Bank account */}
    {openCreateModal && 
            <Basemodal 
            
                modalContent={ <BankAccountModal 
                                    closeFunction={closePopup}                                            
                                    bankAccount={selectedItem}
                                    /> }
                modalTitle={'Add/Edit Bank Account Details'}
                closeFunction={closePopup}
                                    
            />
    }

    </>
  );
};

function BankAccountNewCard({ selBankAccount , openItem }) {

	return (
        <>
        {console.log(`${compName}: Plan card Rendering .... `,selBankAccount)}
		<Card sx={{ height: '100%', position: 'relative', overflow: 'visible' }} type="none">
			<Box
				height={50}
				width={50}
				position="absolute"
				top={-10}
				right={10}

			/>
			<Typography
				variant="h3"
				bgcolor="primary.main"
				align="center"
				fontWeight="light"
				width="100%"
				p={2}
				color="primary.contrastText"
			>
				<AccountBalanceIcon size='small'/> {selBankAccount?.account_name}
			</Typography>
			<Stack spacing={3} alignItems="center" p={3}>
				<Typography
					textAlign="center"
					variant="h4"
					component="h6"
					borderBottom={2}
					borderColor="secondary.main"
				>
                <Stack spacing={1} height="100%">
					{selBankAccount?.account_number} 
                    <Typography variant="caption">(Bank Acc Number)</Typography>
                </Stack>

				</Typography>
				<Divider flexItem>
					<Chip label={selBankAccount?.bank_name} color="primary" variant="outlined" size="small" />
				</Divider>
				<Stack spacing={1} height="100%">

                    {/* <Feature title={selBankAccount?.account_number} key={1} /> */}
                    <Feature title={`Bank Name:  ${selBankAccount?.bank_name}`} key={4} />
                    <Feature title={`Branch:  ${selBankAccount?.branch_name}`} key={1} />
                    <Feature title={`Swift Code:  ${selBankAccount?.bank_code}`} key={2} />
                    <Feature title={`City:  ${selBankAccount?.bank_city}`} key={3} />
                    
				</Stack>
				<Button variant="contained" size="small" disableElevation  onClick={() => openItem(selBankAccount)}>
					Edit
				</Button>
			</Stack>
		</Card>
        </>
	);
}

function Feature({ title, addSX, ...props }) {
	return (
		<Stack
			direction="row"
			spacing={2}
			alignItems="center"
			sx={{
				transition: 'transform .3s',
				'&:hover': {
					transform: 'translateX(5px)',
					'& .MuiTypography-root': {
						color: (theme) => theme.palette.secondary.dark,
					},
				},
				...addSX,
			}}
			{...props}
		>
			<CheckIcon color="success" fontSize="small" />
			<Typography variant="body1" color="textSecondary">
				{title}
			</Typography>
		</Stack>
	);
}

export default BankAccounts;
