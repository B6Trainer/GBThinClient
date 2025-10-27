import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

// Icons


import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import ToastDisplay from '@appcomponents/common/toastdisplay';
import { ERROR_TOAST, SUCCESS_TOAST } from '@appcomponents/utils/constants.jsx';
import { LinearProgress } from '@mui/material';
import CommunityOverviewPage from './CommunityOverviewPage';


const compName='CommunityHome';
const CommunityHome = () => {

    //List configs
    const pageName="Gold Bucks Community";
    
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



  const bgColor='background.paper';
  return (
    <>

		{console.log(`${compName}: Rendering .... `,formData)}
		<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant} toastType={'FLAT'}/>
        <WaitingOverlay loading={loading}>
		<Stack
				my={5}
				direction={{ xs: 'row', sm: 'row' }}
				spacing={1}
				alignItems="center"
				justifyContent="space-between"
			>

                    <Typography
                        className='pageheader'
                        variant='h3'                        
                    >
                        {pageName}
                    </Typography>

		</Stack>
        <Stack
				my={5}
				direction={{ xs: 'row', sm: 'row' }}
				spacing={1}
				alignItems="center"
				justifyContent="space-between"
			>


 

                    <CommunityOverviewPage/>

                    {/* <Button variant="contained" onClick={()=>openWalletModal()} startIcon={<AccountBalanceWalletIcon />}>
                            My Wallet
                    </Button>
                    <Button variant="contained" onClick={reload} startIcon={<RefreshIcon />}>
                            Refresh
                    </Button>
                    </Stack> */}




		</Stack>

        {loading &&  <LinearProgress color={'primary'} />}


              
        </WaitingOverlay>


    </>
  );
};







export default CommunityHome;
