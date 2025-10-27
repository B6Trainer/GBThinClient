import React, {useRef,forwardRef} from 'react';
import DropDown from './dropdown';
import {SignalStatus_DDOptions as dropdownlist} from '../../config'

const compName='SignalStatusDropDown';
const SignalStatusDropDown = forwardRef(

  ({ddName,selectedValue,onChange}, ref) => {

    const childRef = useRef(null);    
  
    const getState = () => {
  
      if (childRef.current) {
        return childRef.current.getState();
      }
  
    };
  
    const handleOnChange = (selectedCode,selectedValue) => {
      if (onChange) {      
        //var target={code:selectedCode,value:selectedValue}
        onChange(selectedCode,selectedValue);
      }
    };

    // Forward the ref to the parent component
    React.useImperativeHandle(ref, () => ({
       getState,
    }));

    return (
      <>
          {console.log(compName+': Rendering  for : ',ddName)}
          <DropDown ref={childRef}  ddName={ddName} dd_Options={dropdownlist} 
                    onChange={handleOnChange}
                    selectedValue={selectedValue} />        
      </>
    );
  }

);

export default SignalStatusDropDown;
