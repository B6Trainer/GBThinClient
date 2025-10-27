import React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

function InputDrawDown(props) {

  const id=(props?.Id)?props.Id:'0';
  const name=(props?.Name)?props.Name:'';
  const optionsList =(props?.DrawDownList)?props.DrawDownList:{};  
  const selectedCode=(props?.DefaultValue)?props.DefaultValue:'0';  
  const onOptionSelect=props.OnOptionSelect;//Call back function on select
  const onInputChange=props.OnInputChange;//Call back function on input change
  const width=(props.width)?props.width:300;
  
  const [value, setValue] = React.useState(selectedCode);
  const [inputValue, setInputValue] = React.useState('');

  const setSelValue = async (selectedItem) => {
    if(selectedItem?.code){
      setValue(selectedItem.code);
      if(onOptionSelect){
        onOptionSelect(selectedItem.code , selectedItem.displayValue,name,id);
      }   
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
      {
        (optionsList && optionsList.length >0 ) &&
        
        <Autocomplete
          id={id}
          name={name}
          sx={{ width: {width} }}
          options={optionsList}
          autoHighlight
          getOptionLabel={(option) => option?.displayValue}
          getOptionSelected={(option, value) => option?.code === value.code}
          
          value={optionsList.find(option => option?.code === value) || null}

          onChange={(event, newValue) => {
            setSelValue(newValue);
          }}

          inputValue={inputValue}
          onInputChange={(event, newInputValue) => {
            setNewInputValue(newInputValue);
          }}

          renderOption={(props, option) => (
            <Box component="li" sx={{ '& > img': { mr: 2, flexShrink: 0 } }} {...props}>          
              {option?.displayValue}
            </Box>
          )}

          renderInput={(params) => (
            <TextField
              {...params}
              displayValue="Select a value"
              inputProps={{
                ...params.inputProps,
                autoComplete: 'off', // disable autocomplete and autofill
              }}
              size='small'
            />
          )}
        />
      }
    </>
  );
}


export default InputDrawDown;
