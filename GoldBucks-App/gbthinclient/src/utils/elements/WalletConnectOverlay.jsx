import React from 'react';
import { Alert, AlertTitle, Backdrop, Box, Button, Stack } from '@mui/material';
import { styled } from '@mui/system';
import { keyframes } from '@mui/system';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const Wrapper = styled('div')({
  position: 'relative',
  display: 'block',
  width: '100%'
});

const StyledBackdrop = styled(Backdrop)({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 1, // Ensure it sits above the component
  backgroundColor: 'rgba(150, 192, 243, 0.8)',
  //opacity: '0.5'
  
});




const WalletConnectOverlay = ({ loading, children}) => {
  return (
    <Wrapper>
      {children}
      <StyledBackdrop open={loading}>
        
      {
        loading &&    
        <>
        <Stack spacing={2} p={1} 
         sx={{
          position: 'absolute',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 3,
          width: 'fit-content',
          maxWidth: '90%', // Optional: To handle smaller screens
        }}
        
        >


        <Alert severity="warning">{/* ["error","info","success","warning"]*/}
									<AlertTitle>Wallet is not connected</AlertTitle>
									  Please connect your wallet with Metamask.
				</Alert>  
                
     
          <Button variant="contained" size="small" endIcon={<ChevronRightIcon />}>
            <w3m-core-button id="web3-login-button"></w3m-core-button>
          </Button>
        

        </Stack>
        </>
        }
      </StyledBackdrop>
    </Wrapper>
  );
};

export default WalletConnectOverlay;
