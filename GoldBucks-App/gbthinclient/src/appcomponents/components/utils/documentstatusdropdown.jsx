import React, {useRef,forwardRef} from 'react';
import DropDown from './dropdown';
import { DocumentStatus_DDOptions as dropdownlist} from '../common/config';

const compName='DocumentStatusDropDown';
const DocumentStatusDropDown = forwardRef(

  ({id , ddName,selectedValue,onChange,isEditable}, ref) => {

    const childRef = useRef(null);    
  
    const getState = () => {
  
      if (childRef.current) {        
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

export default DocumentStatusDropDown;
