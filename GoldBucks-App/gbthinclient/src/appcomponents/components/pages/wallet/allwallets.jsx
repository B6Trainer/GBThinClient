import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';


// Icons


import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants';
// import { IM_WEB_HOST } from '@/utils/appconfig';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import ToastDisplay from '@appcomponents/common/toastdisplay';
import CloudDownloadIcon from '@mui/icons-material/CloudDownload';
import { LinearProgress } from '@mui/material';
import MyWallets from './mywallets';
// import WalletUtil from './WalletUtil';
import ImportWalletNewModal from './importnewwalletmodal';
import PageHeader from '@/components2/pageHeader';



const compName='AllWallets';
const AllWallets = () => {

    const userInfo = useSelector(state => state.userReducer.userSD)
    
    //List configs
    const pageName="Wallets";    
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
    

    const fetchData = async () => {

        clearMessage();

        setLoading(true);

        setLoading(false);

    }


    const reload = async () => {
        clearMessage(); 
        fetchData();         
    };

    useEffect(() => {
        console.log(`${compName}: UseEffect[] initialising ...`);
        fetchData();   

    }, []);


    const [openImportModal, setOpenImportModal] = useState(false);    


    const importNewWallet = async (e) => {
        e.preventDefault();    
        clearMessage();
        setOpenImportModal(true);
    
    };

    const closePopup = async (isModalUpdated) => {      
        setOpenImportModal(false); 
        if(isModalUpdated){
            reload();
        }       
    }

    const [popupWindow, setPopupWindow] = useState(null);


     // Listen for the response from App B
    // useEffect(() => {
    //     const handleResponse = (event) => {
    //     if (event.origin !== IM_WEB_HOST) {
    //         //console.warn('Received response from untrusted origin:', event.origin);
    //         return;
    //     }
    //     console.log('Received response from trusted origin:', event.data);
    //         alert('Response received from Wallet Window'+event.data);

    //     };

    //     window.addEventListener('message', handleResponse);

    //     return () => {
    //     window.removeEventListener('message', handleResponse);
    //     };
    // }, []);



  return (
    <>

		{console.log(`${compName}: Rendering .... `)}
        
        <WaitingOverlay loading={popupWindow}>
            <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} toastType={'FLAT'}/>
            <Stack  my={5} direction={{ xs: 'row', sm: 'row' }}
                    spacing={2} alignItems="center" justifyContent="space-between">

                    <PageHeader title={pageName}/>
                    
                    <Stack direction="row" alignItems="center" spacing={6}>
                            
                            {/* <Button variant="contained" onClick={createNewWallet} startIcon={<CloudDownloadIcon />}>
                                    Create Wallet
                            </Button> */}
                            <Button variant="contained" onClick={importNewWallet} startIcon={<CloudDownloadIcon />} disabled={true}>
                                    Import Wallet
                            </Button>

                    </Stack>




            </Stack>
            {loading &&  <LinearProgress color={'primary'} />}

            {/* <PrimaryWalletCard/> */}
            <MyWallets/>

            {/* Import Wallet modal */}
		    {openImportModal && <ImportWalletNewModal closeFunction={closePopup}/>}

			</WaitingOverlay>
    </>
  );
};







export default AllWallets;
