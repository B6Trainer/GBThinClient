import React from 'react';
import Button from '@mui/material/Button';
import { keyframes } from '@emotion/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// Define the blinking keyframes
const blink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;


function BlinkingButton({ children, onClick ,btnColor }) {

    //const btnBGColor = (btnColor || btnColor != undefined)?color:'secondary.200';
    const btnBGColor = btnColor || "secondary.200";
    const handleClick = () => {
        if(onClick){
            onClick();
        }    
    };

  return (
    
      <Button
        variant="contained"
        sx={{
          animation: `${blink} 1s infinite`,
          backgroundColor:btnBGColor,
          color:btnBGColor,
        }}
        onClick={handleClick}
        size='small'

      >
        {children}
      </Button>
    
  );
}

export default BlinkingButton;
