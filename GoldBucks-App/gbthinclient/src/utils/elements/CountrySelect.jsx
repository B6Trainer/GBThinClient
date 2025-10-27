import React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';



import { COUNTRIES_LIST } from './ElementsConstants';

function CountrySelect(props) {

  const id=(props?.Id)?props.Id:'';
  const selectedCode=(props?.DefaultValue)?props.DefaultValue:'0';
  const onOptionSelect=props.OnOptionSelect;
  const onInputChange=props.OnInputChange;
  const optionsList =COUNTRIES_LIST;
  
  const [value, setValue] = React.useState(selectedCode);
  const [inputValue, setInputValue] = React.useState('');

  const setSelValue = async (selectedItem) => {
    setValue(selectedItem.code);
    if(onOptionSelect){
      onOptionSelect(id,selectedItem.code , selectedItem.displayValue);
    }    
  }

  const setNewInputValue = async (inputValue) => {
    setInputValue(inputValue);
    if(onInputChange){
      onInputChange(inputValue);
    }
  }

  return (
    <>

      <Stack direction="row">
        <Grid item xs={12} sm={6} md={6}>									
                <Typography variant="inherit" display="block">
                  Country:  {optionsList.find(option => option.code == selectedCode)?.displayValue}	
                  
                </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={6}>
                          
          <Autocomplete
            id={id}
            sx={{ width: 200 }}
            options={optionsList}
            size='small'
            autoHighlight
            getOptionLabel={(option) => option.displayValue}
            getOptionSelected={(option, value) => option.code === value.code}
            
            value={optionsList.find(option => option.code === value) || null}

            onChange={(event, newValue) => {
              setSelValue(newValue);
            }}

            inputValue={inputValue}
            onInputChange={(event, newInputValue) => {
              setNewInputValue(newInputValue);
            }}


            renderOption={(props, option) => (
              <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>
                <img
                  loading="lazy"
                  width="20"
                  srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
                  src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
                  alt=""
                />
                {option.displayValue} ({option.code}) +{option.phone}
              </Box>
            )}

            renderInput={(params) => (
              <TextField
                {...params}
                displayValue="Choose a country"
                inputProps={{
                  ...params.inputProps,
                  autoComplete: 'off', // disable autocomplete and autofill
                }}
              />
            )}
          />
        </Grid>
      </Stack>


    </>
  );
}


export default CountrySelect;
