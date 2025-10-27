import React from 'react';
import { Backdrop, CircularProgress } from '@mui/material';
import { styled } from '@mui/system';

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
  backgroundColor: 'rgba(150, 192, 243, 0.5)',
  //opacity: '0.5'
  
});

const LoadingOverlay = ({ loading, children }) => {
  return (
    <Wrapper>
      {children}
      <StyledBackdrop open={loading}>
        <CircularProgress color="warning" />
      </StyledBackdrop>
    </Wrapper>
  );
};

export default LoadingOverlay;
