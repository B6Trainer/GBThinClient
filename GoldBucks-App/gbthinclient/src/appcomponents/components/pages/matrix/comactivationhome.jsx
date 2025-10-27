import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate ,useLocation} from 'react-router-dom';
import Card from '@mui/material/Card';

// Icons
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

import NodeCard from '@/appcomponents/components/pages/matrix/nodecard';
import MatrixAPI from '@appcomponents/api/matrixapi.jsx';
import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';

import ToastDisplay from '@appcomponents/common/toastdisplay';
import RefreshIcon from '@mui/icons-material/Refresh';
import { LinearProgress } from '@mui/material';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import ConfirmationPopup from '@/appcomponents/elements/confirmationpopup';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import BuyConfirmationPopup from './buyconfirmationpopup';
import WalletDetails from '../wallet/walletdetails';
import WalletDetailsPopup from './walletdetailspopup';
import BlinkingElement from '@/utils/elements/BlinkingElement';
import { URI_MEMBER_NODES } from '../../api/URL';


const compName='ComActivationHome';
const ComActivationHome = () => {

    const userInfo = useSelector(state => state.userReducer.userSD)
    const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);
	
    const userAcc=userInfo?.user_acc;
    const walletStatus=userAcc?.wallet_status;

    const navigate = useNavigate();
    const {createNode} = MatrixAPI();

    //List configs
    const pageName="Community Activation";
    const listName='nodes_list';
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


    const [displayStatus, setDisplayStatus] = useState(false);    


    useEffect(() => {
        console.log(`${compName}: UseEffect[] initialising ...`);

    }, []);





    const joinFromPopup = async (joinCCY) => {           
        joinNode(joinCCY);       
    }

    const joinNode = async (joinCCY) => {
        
        setLoading(true);

        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email,
                node_name: 'User Node',
                amount: 10,
                token_name: joinCCY            
            }
        
            const responsedata = await createNode(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){                
                
                displayToastMessage(SUCCESS_TOAST,"Node created successfully");
                setDisplayStatus(true);
                console.log(`${compName}: Success creating Node. `,responsedata.respObject[listName]);
                window.location.reload();

            }
            else{
                displayToastMessage(ERROR_TOAST,"Joining Failed! "+responsedata.responseMessage);
                console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
            }

        }else{
            setDisplayStatus(false);
            setErrorMessage("User not logged in. Unable to fetch details.");
            console.error(`${compName}: User not logged in. Unable to fetch details. `);
        }
       
        setLoading(false);
       
    }


    const closePopup = async (modelUpdated) => {      
        setOpenCreateModal(false);
        setSelectedItem(null); 
		if(modelUpdated){
			fetchData();
		}
      
    }

    const gotoNodesHome = async () => {      
        navigate(URI_MEMBER_NODES);
      
    }


    



    const [joinConfirmationModal, setJoinConfirmationModal] = useState(false); 

    const openJCModal = async () => {           
        
        setJoinConfirmationModal(true);
    }

    const closeJCModal = async (response) => {           
        
        setJoinConfirmationModal(false);
        if (response === 'GBUSD' || response === 'USDT'){
            joinFromPopup(response)
        }
    }

    const [openWallet, setOpenWallet] = useState(false); 
    const openWalletModal = async () => {                  
        setOpenWallet(true);
    }

    const closeWalletModal = async () => {                   
        setOpenWallet(false);
    }

    
  return (
    <>

		{console.log(`${compName}: Rendering .... `)}
		<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} />
        <WaitingOverlay loading={loading}>
		
        <Stack my={5} direction={{ xs: 'row', sm: 'row' }}
				spacing={1} alignItems="center" justifyContent="space-between">

                    <Typography className='pageheader'variant='h3'>
                        {pageName}
                    </Typography>


		</Stack>

        <Stack my={5} direction={{ xs: 'row', sm: 'row' }}
				spacing={1} alignItems="center" justifyContent="space-between">

                <Stack direction="row" alignItems="center" spacing={2}>
                    <Button variant="contained" onClick={()=>openWalletModal()} startIcon={<AccountBalanceWalletIcon />}>
                            My Wallet
                    </Button>
                </Stack>

		</Stack>


        {loading &&  <LinearProgress color={'primary'} />}

            {

                (walletStatus === 'A')?
                (

                    <>       



                        <Stack  className='background-glossy' component={Card}	height="100%" p={2} direction="column"
                                spacing={4}
                            sx={{
                                overflow: 'visible',
                                transition: 'all 0.5s',
                                position: 'relative',
                                border:  2 ,
                                borderColor: 'primary.main' ,
                                '&:hover': {
                                    transform: 'translateY(-10px)',
                                },
                                marginBottom: 1
                            }}
                        >

                        <Typography  variant='h3'>
                            Your wallet is activated!
                        </Typography>
                        <Typography  variant='h5'>
                            You can proceed with Joining the community and Swapping GBUSD
                        </Typography>
                            
                            <Button variant="contained" onClick={()=>gotoNodesHome()} startIcon={<AccountBalanceWalletIcon />}>
                                Join the community
                            </Button>


                            <Button variant="contained" onClick={()=>openWalletModal()} startIcon={<AccountBalanceWalletIcon />}>
                                Swap GBUSD
                            </Button>

                        </Stack>    
                
                    </>
                

                )
                :
                (
                    <>
                        <WelcomeSection
                            openWalletModal={openWalletModal}
                            openJCModal={openJCModal}
                            displayToastMessage={displayToastMessage}
                        />
                    </>
                )

            }


              
        </WaitingOverlay>
        {/* Confirmation modal */}
        {joinConfirmationModal && <BuyConfirmationPopup closePopup={closeJCModal} 
                                    message={`Please confirm to join new node !`}
                                    displayToastMessage={displayToastMessage}
                                    callBackContent={'1'} 
                                    />}

        {openWallet && <WalletDetailsPopup closePopup={closeWalletModal} 
                                    walletAddress={userAcc?.primary_wallet}                                   
                                    displayToastMessage={displayToastMessage}
                                    />}

    </>
  );
};


function WelcomeSection(props) {

    const openWalletModal = props.openWalletModal;
    const openJCModal = props.openJCModal;
    const displayToastMessage=props.displayToastMessage;

    const userInfo = useSelector(state => state.userReducer.userSD)
    const userAcc=userInfo?.user_acc;
    const walletStatus=userAcc?.wallet_status;

    const {activateWallet} = MatrixAPI();
    const [loading, setLoading] = useState(false);

    const activateMyWallet = async () => {
        
        setLoading(true);

        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email          
            }
        
            const responsedata = await activateWallet(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
                
                displayToastMessage(SUCCESS_TOAST,"Wallet Activated successfully");
                console.log(`${compName}: Success- Wallet Activated. `,responsedata.respObject);
                window.location.reload();
            }
            else{
                displayToastMessage(ERROR_TOAST,"Wallet Activation Failed! "+responsedata.responseMessage);
                console.error(`${compName}: Unable to activate wallet. ` + responsedata.responseMessage);
            }

        }else{

            setErrorMessage("User not logged in. Unable to fetch details.");
            console.error(`${compName}: User not logged in. Unable to fetch details. `);
        }
       
        setLoading(false);
       
    }

    const bgColor='background.paper';
    return (
  
      <>    

            <Stack  className='background-glossy' component={Card}	height="100%" p={1} direction="column" spacing={1} bgcolor={bgColor}
                                                        sx={{
                                                            overflow: 'visible',
                                                            transition: 'all 0.5s',
                                                            position: 'relative',
                                                            border:  2 ,
                                                            marginBottom: 2,
                                                            borderColor: 'primary.main' ,
                                                            '&:hover': {
                                                                transform: 'translateY(-10px)',
                                                            },

                                                        }}
                                                    >

                    <Grid container spacing={1} mb={5}>
                        <Grid spacing={2} item xs={12} sm={6} md={12}>
                            <Stack direction="column" alignItems="center" spacing={2}>
                            <Stack direction="column" alignItems="center" >
                                    <Typography  variant='h3'>
                                        Welcome to Gold Bucks!
                                    </Typography>
                                    <Typography  variant='h5'>
                                        Start your golden journey from here.
                                    </Typography>

                            </Stack>
                        
                            </Stack>
                        </Grid>
                    </Grid>                               

            </Stack>

            {loading &&  <LinearProgress color={'primary'} />}
            <WaitingOverlay loading={loading}>
            <Stack  className='background-glossy' component={Card}	height="100%" p={2} direction="column"
                    spacing={1} bgcolor={bgColor}
                            sx={{
                                overflow: 'visible',
                                transition: 'all 0.5s',
                                position: 'relative',
                                border:  2 ,
                                borderColor: 'primary.main' ,
                                '&:hover': {
                                    transform: 'translateY(-10px)',
                                },
                                marginBottom: 1
                            }}
                        >
                <Grid container spacing={1} mb={5}>
                    <Grid spacing={2} item xs={12} sm={6} md={12}>
                        <Stack direction="column" alignItems="center" spacing={2}>

                        <Typography  variant='h3'>
                            Steps to activate your wallet
                        </Typography>

                        
                        <>
                            <Typography  variant='h5'>
                                Step1: Fund your wallet with 2$ worth BNB for activation.
                            </Typography>
                            
                            <BlinkingElement>
                                <Button variant="contained" onClick={()=>openWalletModal()} startIcon={<AccountBalanceWalletIcon />}>
                                        Fund the Wallet
                                </Button>
                            </BlinkingElement>

                            <Typography  variant='h5'>
                                Step2: Afer Funding, Activate your wallet.
                            </Typography>

                            <Button variant="contained" onClick={()=>activateMyWallet()} startIcon={<AccountBalanceWalletIcon />}>
                                    Activate Wallet
                            </Button>
                        
                        </>
      


                        <Typography  variant='h5'>
                            Step3: Proceed to create your Node or Swap GB-USD
                        </Typography>
                        {
                            (walletStatus === 'A')?
                            (
                                <>
                                    <BlinkingElement>
                                        <Button variant="contained" onClick={(e)=>openJCModal()} startIcon={<PersonAddIcon />}>
                                                Join the community Node
                                        </Button>
                                    </BlinkingElement>         

                                    <BlinkingElement>
                                        <Button variant="contained" onClick={(e)=>openJCModal()} startIcon={<PersonAddIcon />}>
                                                Join the community Node
                                        </Button>
                                    </BlinkingElement>                                
                                </>
                            )
                            :
                            (
                                <>
                                    <Typography  variant='h5'>
                                        Please activate your wallet to join the network
                                    </Typography>                                    
                                </>
                            )
                        }            


                        </Stack>
                    </Grid>
                </Grid>                               

            </Stack>
            </WaitingOverlay>
  
      </>
  
    );
}




export default ComActivationHome;
