import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { Stack, Typography } from '@mui/material';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Fade from '@mui/material/Fade';
import Modal from '@mui/material/Modal';

import WalletAPI from '../../api/walletapi';
import { SUCCESS_CODE } from '../../utils/errorcodes';
import WalletDetails from '../wallet/walletdetails';
import WalletCard from '../wallet/walletcard';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  height: 650,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const compName='WalletDetailsPopup: ';
export default function WalletDetailsPopup(props) {

  const userInfo = useSelector(state => state.userReducer.userSD);
  const displayToastMessage = props.displayToastMessage;    
  const handleClose=props.closePopup;
  const [displayStatus, setDisplayStatus] = useState(false);   
  const [loading, setLoading] = useState(false);

  const {getPrimaryWallet} = WalletAPI();
  const [formData, setFormData] = useState({  });

  const clearMessage = () => {
	  displayToastMessage(null,null);
	};

  const fetchData = async () => {


    clearMessage();

    setLoading(true);

    if(userInfo?.email !=null){

        var requestBody ={ 
            email:userInfo?.email,                             
        }
    
        const responsedata = await getPrimaryWallet(requestBody);
        if( responsedata.responseCode === SUCCESS_CODE){

            setFormData(responsedata.respObject?.wallet);
            setDisplayStatus(true);

            console.log(`${compName}: Success on Wallet fetch. `,responsedata.respObject?.wallet);
        }
        else{
        console.error(`${compName}: Unable to fetch wallet. ` + responsedata.responseMessage);
        }

    }else{
        setDisplayStatus(false);
        //setErrorMessage("User not logged in. Unable to fetch wallets.");
        console.error(`${compName}: User not logged in. Unable to fetch wallet. `);
    }
   
    setLoading(false);

  }

  const closeModal = () => {          
        
    handleClose()
    
  }

  useEffect(() => {
    console.log(`${compName}: UseEffect[userInfo] initialising ...`);
    fetchData();   

  }, [userInfo]);


  return (
    <div>

      <Modal

        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={closeModal}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >

        <Fade in={open}>

          <Box sx={style}  alignItems="center"  className='background-gradient' >

                {/* <WalletDetails walletAddress={userAcc?.primary_wallet} displayToastMessage={displayToastMessage} simplebalance={true}/>	 */}
                <Stack direction="column" sx={{ mt: 2 , mb: 2}} alignItems="center" spacing={6}>

                  {
                    (formData?.wallet_address)?
                    (
                      <>
                          <WalletCard walletDetail={formData} closeFunction={closeModal}/>
                      </>
                    ):
                    (
                      <>
                      		<Typography variant="caption">Wallet is loading...</Typography>
                      </>
                    )

                  }

                  {/* <Button variant="contained" onClick={(e)=>closeModal()} >
                      Close
                  </Button> */}
                </Stack>

          </Box>

        </Fade>

      </Modal>

    </div>
  );
}
