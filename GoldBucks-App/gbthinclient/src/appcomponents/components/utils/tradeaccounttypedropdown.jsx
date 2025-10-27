import React, {useRef,forwardRef} from 'react';
import DropDown from './dropdown';
import {tradeAccountType_DDOptions as dropdownlist} from '../../config'

const compName='TradeAccountTypeDropDown';
const TradeAccountTypeDropDown = forwardRef(

  ({id , ddName,selectedValue,onChange,isEditable}, ref) => {

    const childRef = useRef(null);    
  
    const getState = () => {
  
      if (childRef.current) {
        var val=childRef.current.getState();
        console.log(compName+': DD state: ', val);
        return childRef.current.getState();
      }
  
    };
  
    // Forward the ref to the parent component
    React.useImperativeHandle(ref, () => ({
       getState,
    }));

    const handleOnChange = (selectedCode,selectedValue) => {
      if (onChange) {      
        var target={id:id, name:ddName , code:selectedCode,value:selectedValue}
        onChange(target);
      }
    };

    return (
      <>          
          <DropDown ref={childRef}  ddName={ddName} dd_Options={dropdownlist}
                     selectedValue={selectedValue} 
                     onChange={handleOnChange} isEditable={isEditable}
                     />        
      </>
    );
  }

);

export default TradeAccountTypeDropDown;
