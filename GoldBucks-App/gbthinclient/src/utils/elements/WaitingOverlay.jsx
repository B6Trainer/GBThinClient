import React from 'react';
import { Backdrop, Box, CircularProgress } from '@mui/material';
import { styled } from '@mui/system';
import { keyframes } from '@mui/system';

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

const doubleBounceKeyframe = keyframes`
	0%, 100% {
		-webkit-transform: scale(0);
		transform: scale(0);
	}
	50% {
		-webkit-transform: scale(1);
		transform: scale(1);
	}
`;


const DoubleBounceChild = styled('div')(({ theme, color }) => ({
	opacity: '.6',
	borderRadius: '50%',
	width: '100%',
	height: '100%',
	backgroundColor: 'green' || theme.palette.primary.main,
	position: 'absolute',
	top: 0,
	left: 0,
	animation: `${doubleBounceKeyframe} 2s infinite ease-in-out`,
	webkitAnimation: `${doubleBounceKeyframe} 2s infinite ease-in-out`,
	'&:nth-of-type(2)': {
		animationDelay: '-1s',
	},
}));

const WaitingOverlay = ({ loading, children ,addSx}) => {
  return (
    <Wrapper>
      {children}
      <StyledBackdrop open={loading}>
        <Box
        position="relative"
        width={40}
        height={40}
        sx={{
          ...addSx,
        }}
      >
        <DoubleBounceChild color={"info"} />
        <DoubleBounceChild color={"info"} />
        </Box>
      </StyledBackdrop>
    </Wrapper>
  );
};

export default WaitingOverlay;
