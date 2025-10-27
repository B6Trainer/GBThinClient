import React from 'react';
import { keyframes } from '@emotion/react';
import Stack from '@mui/material/Stack';

// Define the blinking keyframes
const blink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;


function BlinkingElement({ children,onClick }) {

    
  const handleClick = () => {
      if(onClick){
          onClick();
      }    
  };

  return (
    
      <Stack        
        sx={{ animation: `${blink} 1s infinite` }}
        onClick={handleClick} size='small'
      >
        {children}
      </Stack>
    
  );
}

export default BlinkingElement;
