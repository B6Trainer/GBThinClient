import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';


// Icons
import WalletCard from '@/appcomponents/components/pages/wallet/walletcard';
import ImportWalletModal from './importwalletmodal';
import WalletAPI from '@appcomponents/api/walletapi';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';

import ToastDisplay from '@appcomponents/common/toastdisplay';
import RefreshIcon from '@mui/icons-material/Refresh';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import { IconButton, LinearProgress } from '@mui/material';

import { ERROR_TOAST, SUCCESS_TOAST } from '../../utils/constants';



const compName='MyWallets';
const MyWallets = () => {

    const userInfo = useSelector(state => state.userReducer.userSD)
    
    const {getWalletList} = WalletAPI();

    //List configs
    const listName='wallet_list';
    const [loading, setLoading] = useState(false);

	const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
  
	const clearMessage = () => {
	  setToastMessage('');
	  setVariant('');
	};
	const setErrorMessage = (message) => {
	  displayToastMessage(ERROR_TOAST,message);
	};
	const setSuccessMessage = (message) => {
	  displayToastMessage(SUCCESS_TOAST,message);
	};
	
	const displayToastMessage = (variant, message) => {
	  setVariant(variant);
	  setToastMessage(message);
	  setToggleMessage(!toggleMessage);
	};

    const [openImportModal, setOpenImportModal] = useState(false);    
    const [selectedItem, setSelectedItem] = useState(null);
    const [displayStatus, setDisplayStatus] = useState(false);   
    
    const [formData, setFormData] = useState({  });


    const fetchData = async () => {

        clearMessage();

        setLoading(true);

        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email,                             
            }
        
            const responsedata = await getWalletList(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){

                setFormData([...responsedata.respObject[listName]]);
                setDisplayStatus(true);

                console.log(`${compName}: Success on Wallets List fetch. `,responsedata.respObject[listName]);
            }
            else{
            console.error(`${compName}: Unable to fetch wallets. ` + responsedata.responseMessage);
            }

        }else{
            setDisplayStatus(false);
            //setErrorMessage("User not logged in. Unable to fetch wallets.");
            console.error(`${compName}: User not logged in. Unable to fetch wallets. `);
        }
       
        setLoading(false);

    }

      
    const reload = async () => {
        clearMessage(); 
        fetchData();         
    };

    useEffect(() => {
        console.log(`${compName}: UseEffect[userInfo] initialising ...`);
        fetchData();   

    }, [userInfo]);

    useEffect(() => {
        console.log(`${compName}: UseEffect[] initialising ...`);

    }, []);


    const closePopup = async (modelUpdated) => {      
        setOpenImportModal(false);
        setSelectedItem(null); 
		if(modelUpdated){
			fetchData();
		}
      
    }


    useEffect(() => {    
    console.log(compName+" Use effect[formData] initialising ",formData);     
    
    }, [formData]);
    

  
  return (
    <>

		{console.log(`${compName}: Rendering .... `,formData)}
		<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} toastType={'FLAT'}/>
		<Stack
				my={5}
				direction={{ xs: 'row', sm: 'row' }}
				spacing={2}
				alignItems="center"
				justifyContent="space-between"
			>
						<IconButton size="large" title='Click to edit name'>
						<AccountBalanceWalletIcon fontSize='small' color="info"/>
						<Typography ml={1} textAlign="center" variant="body2">{'All Wallets'}</Typography>
						</IconButton>  


                <Stack direction="row" alignItems="center" spacing={6}>

                        <Button variant="contained" onClick={reload} startIcon={<RefreshIcon />}>
                                Refresh
                        </Button>

                </Stack>




		</Stack>


        {loading &&  <LinearProgress color={'primary'} />}



        <>       
            {displayStatus && 
                    <>
                        <Grid container spacing={7} alignItems="stretch" alignContent="stretch" mb={10}>

                                {formData?.map((listItem,index) => (

                                            <Grid item xs={12} sm={6} md={4} key={index}>

                                                <WalletCard walletDetail={listItem}                                                     
                                                    closeFunction={closePopup}/>

                                            </Grid>

                                        ))                                                                                  
                                }

                                {(!formData || formData?.length == 0) && 
                                                    <>
                                                    <Alert severity="info">		
                                                    {/* ["error","info","success","warning"]*/}
                                                        No wallets available to be displayed
                                                    </Alert>  
                                                    </>

                                }

                        </Grid>
                    </>

            }

            {(!formData || formData?.length == 0) && 
                    <>
                    <Alert severity="info">		
                    {/* ["error","info","success","warning"]*/}
                        No wallets available to be displayed
                    </Alert>  
                    </>

            }

        
        </>

              
        {/* Import Wallet Modal */}
        {openImportModal && <ImportWalletModal closeFunction={closePopup}                                       
                                        />}


    </>
  );
};







export default MyWallets;
