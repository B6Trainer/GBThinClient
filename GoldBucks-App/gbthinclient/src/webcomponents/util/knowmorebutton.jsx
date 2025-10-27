import * as React from "react";
import { useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Button, CircularProgress, Stack, Typography } from "@mui/material";
import LoginIcon from '@mui/icons-material/Login';



function KnowMoreButton(props) {

  const link = props.destinationlink;
  const newTab = (props.newTab == 'Y');
  
 
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = React.useState(false);		
  const handleSubmit = async (e) => {
		e.preventDefault();
		
        if(newTab){
            window.open(link, '_blank');    
        }else{
            setIsLoading(true);
            setTimeout(() => {
                navigate(link);
                setIsLoading(false);
            }, 1000);
        }



	};
	
	return (
		<>			
            
                <Button
                    sx={{
                      display: "flex", // Or "inline-flex" if needed
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%", 
                      color: 'primary.contrastText',
                      ' &:not(:disabled)': {
                        background: (theme) =>
                          `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
                      },
                      '&:hover': {
                        background: (theme) =>
                          `linear-gradient(90deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
                      },
                    }}
                    type="submit" 
                    variant="outline"
                    disabled={isLoading}
                    onClick={(e) => handleSubmit(e)}
                    endIcon={
                      isLoading ? (
                        <CircularProgress
                          color="secondary"
                          size={25}
                          sx={{
                            my: 'auto',
                          }}
                        />
                      ) : (
                        <LoginIcon />
                      )
                    }
                    fullWidth
                    color="primary"
                  >
                    Know More
              </Button>

     
		</>
	);
}

export default KnowMoreButton;
