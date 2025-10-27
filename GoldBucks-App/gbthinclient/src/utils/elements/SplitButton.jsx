import * as React from 'react';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';


const emptyOptions = [
    { code: 'NA', displayValue: 'No Options available' ,disabled:0},    
  ];

export default function SplitButton(props) {

  const options =(props?.OptionsList)?props?.OptionsList:emptyOptions;
  
  var defaultValue;
  if(props?.OptionsList){
    defaultValue=(props?.DefaultValue)?props?.DefaultValue:'NA';
  }
  else{
    defaultValue='NA';
  }
  const selectedCode=defaultValue;
  
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef(null);
  const [selectedIndex, setSelectedIndex] = React.useState(selectedCode);

  const handleClick = (selValue) => {
    console.info(`You clicked ${options.find(option => option.code === selValue)?.displayValue}`);
  };

  const handleMenuItemClick = (code, index) => {
    setSelectedIndex(code);
    setOpen(false);
    if(props?.handleMenuItemClick){
        props?.handleMenuItemClick(code);
    }
    console.info(`You selected `,code);
  };

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }

    setOpen(false);
  };

  return (
    <React.Fragment>
      <ButtonGroup
        variant="contained"
        ref={anchorRef}
        aria-label="Button group with a nested menu"
      >
        <Button onClick={() => handleClick(selectedIndex)}>
            {options.find(option => option.code === selectedIndex)?.displayValue}
        </Button>

        <Button
          size="small"
          aria-controls={open ? 'split-button-menu' : undefined}
          aria-expanded={open ? 'true' : undefined}
          aria-label="select merge strategy"
          aria-haspopup="menu"
          onClick={handleToggle}
        >
          <ArrowDropDownIcon />
        </Button>
      </ButtonGroup>

      <Popper
        sx={{
          zIndex: 1,
        }}
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        disablePortal
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === 'bottom' ? 'center top' : 'center bottom',
            }}
          >
            <Paper>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList id="split-button-menu" autoFocusItem>
                  {options.map((option, index) => (
                    <MenuItem
                      key={option?.code}
                      disabled={option?.disabled == 0}
                      selected={option?.code === selectedIndex}
                      onClick={() => handleMenuItemClick(option?.code, index)}
                    >
                      {option?.displayValue}
                    </MenuItem>
                  ))}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </React.Fragment>
  );
}
