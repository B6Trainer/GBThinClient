import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link as RouterLink, useNavigate ,useLocation} from 'react-router-dom';

// Icons
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

import NodeCard from '@/appcomponents/components/pages/matrix/nodecard';
import MatrixAPI from '@appcomponents/api/matrixapi.jsx';
import { SUCCESS_CODE } from '@appcomponents/utils/errorcodes.jsx';

import BlinkingElement from '@/utils/elements/BlinkingElement';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import ToastDisplay from '@appcomponents/common/toastdisplay';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Divider, LinearProgress } from '@mui/material';
import BuyConfirmationPopup from './buyconfirmationpopup';
import WalletDetailsPopup from './walletdetailspopup';
import { URI_COM_ACTIVATE, URI_HOME } from '../../api/URL';
import PageHeaderSection from '../pageheadersection';
import GoldCard from '../gold/goldcard';


const compName='MyNodes';
const MyNodes = () => {

    const userInfo = useSelector(state => state.userReducer.userSD)
    
    const userAcc=userInfo?.user_acc;
    const walletStatus=userAcc?.wallet_status;
	const navigate = useNavigate();

    const {createNode,getMyNodes} = MatrixAPI();

    //List configs
    const pageName="My Nodes";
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
    const [nodeCount, setNodeCount] = useState();    
    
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

        clearMessage();

        setLoading(true);

            var requestBody ={ 
                email:userInfo?.email            
            }
        
            const responsedata = await getMyNodes(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
                const nodeList=responsedata.respObject[listName]
                setFormData([...nodeList]);
                setNodeCount((nodeList)?nodeList?.length:0);
                setDisplayStatus(true);
                console.log(`${compName}: Success on Nodes detail fetch. `,responsedata.respObject[listName]);
            }
            else{
                setDisplayStatus(false);
                //setErrorMessage("Unable to fetch Node details.");    
                console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
            }

       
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

    useEffect(() => {
        console.log(`${compName}: UseEffect[userInfo] initialising ...`);

        if (walletStatus === 'P')
        {			
			navigate(URI_COM_ACTIVATE);
        }

        fetchData();   

    }, [userInfo]);

    
    const openItem = async (selItem) => {           
        setSelectedItem(selItem);
        setOpenCreateModal(true);
    }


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
                //setFormData([...responsedata.respObject[listName]]);
                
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


    useEffect(() => {    
    console.log(compName+" Use effect[formData] initialising ",formData);     
    
    }, [formData]);
    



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

		{console.log(`${compName}: Rendering .... `,formData)}
		<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} />
        <WaitingOverlay loading={loading}>
		
        <PageHeaderSection PageName={pageName}/>

        <Stack my={5} direction={{ xs: 'row', sm: 'row' }}
				spacing={1} alignItems="center" justifyContent="space-between">

                <Stack direction="row" alignItems="center" spacing={2}>
                    <Button variant="contained" onClick={()=>openWalletModal()} startIcon={<AccountBalanceWalletIcon />}>
                            Wallet
                    </Button>
                    <Button variant="contained" onClick={reload} startIcon={<RefreshIcon />}>
                            Refresh
                    </Button>
                </Stack>
                <Typography variant='h5'>
                        {`Nodes: ${nodeCount}`}
                    </Typography>

		</Stack>


        {loading &&  <LinearProgress color={'primary'} />}

            {

                (walletStatus === 'A')?
                (

                    <>       
                        {displayStatus && 
                                <>
                                    <Grid container spacing={3}   mb={10}>

                                            {formData.map((listItem,index) => (

                                                    <>
                                                    
                                                    
                                                        <Grid item xs={12} sm={12} md={6} key={`node${index}`}>

                                                            <NodeCard nodeDetail={listItem}
                                                                openItemScreen={openItem} 
                                                                closeFunction={closePopup}
                                                                reload={reload}
                                                                displayToastMessage={displayToastMessage}
                                                                />

                                          
                   
                                                        </Grid>
                                                        
                                                        <Grid item xs={12} sm={12} md={6} key={`gbx${index}`}>


                                                        <GoldCard nodeDetail={listItem}                                                                
                                                            displayToastMessage={displayToastMessage}
                                                            />

                                                        </Grid>

                                                        
                                                        </>

                                                    ))                                                                                  
                                            }


                                    </Grid>
                                </>

                        }

                        {(!formData || formData?.length == 0) && 
                                <>

                                    <WelcomeSection
                                        openWalletModal={openWalletModal}
                                        openJCModal={openJCModal}
                                        displayToastMessage={displayToastMessage}
                                    />

                                </>

                        }

                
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

    
    const openJCModal = props.openJCModal;
    const [loading, setLoading] = useState(false);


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
                            
                            <Stack direction="column" alignItems="center" spacing={2} >
                                    <Typography  variant='h3'>
                                        Welcome to Gold Bucks Community!
                                    </Typography>
                                    <Typography  variant='h5'>
                                        Start building your team to open up your passive income.
                                    </Typography>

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
                            Join the community
                        </Typography>

    
                        <Typography  variant='h5'>
                            Click the below Create button to join the network
                        </Typography>

                        <BlinkingElement>
                            <Button variant="contained" onClick={(e)=>openJCModal()} startIcon={<PersonAddIcon />}>
                                    Create your first Node
                            </Button>
                        </BlinkingElement>                                    
          
                        <Typography  variant='h5'>
                            Please ensure your wallet is funded with a minimum of 10 USDT/GBUSD and 1$ BNB for gas fee
                        </Typography>

                        </Stack>

                    </Grid>

                </Grid>                               

            </Stack>
            </WaitingOverlay>
  
      </>
  
    );
  }




export default MyNodes;
