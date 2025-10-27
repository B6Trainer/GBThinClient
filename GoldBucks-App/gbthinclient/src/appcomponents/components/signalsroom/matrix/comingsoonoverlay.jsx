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
  backgroundColor: 'rgba(199 212 228 , 0.8)',
  //opacity: '0.5'
  //rgb(199 212 228 / 55%)
});




const ComingSoonOverlay = ({ loading, children}) => {
  return (
    <Wrapper>
      {children}
      <StyledBackdrop open={loading}>
        
        <Stack spacing={1} p={1} 
         sx={{
          position: 'relative',
          //top: '20px',
          left: '40%',
          transform: 'translateX(-50%)',
          zIndex: 3,
          width: 'fit-content',
          maxWidth: '100%', // Optional: To handle smaller screens
        }}
        
        >

              <Button  fullWidth disableElevation size="large" color="warning" 
									variant={ 'contained'}
							>
								Coming Soon
							</Button>

    
                


        </Stack>

      </StyledBackdrop>
    </Wrapper>
  );
};

export default ComingSoonOverlay;
