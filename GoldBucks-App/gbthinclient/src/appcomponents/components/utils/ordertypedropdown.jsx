import React, {useRef,forwardRef} from 'react';
import DropDown from './dropdown';
import {orderType_Options} from '../../config'

const compName='OrderTypeDropDown';
const OrderTypeDropDown = forwardRef(

  ({ddName,selectedValue},ref) => {

    const childRef = useRef(null);    
    const ddOptions=orderType_Options;
  
 

    const getState = () => {
  
      if (childRef.current) {
        let val=childRef.current.getState();        
        return childRef.current.getState();
      }
  
    };
  
    // Forward the ref to the parent component
    React.useImperativeHandle(ref, () => ({
      getState,
    }));

  
    return (
      <>          
          <DropDown ref={childRef}  ddName={ddName} dd_Options={ddOptions} selectedValue={selectedValue} />        
      </>
    );
  }
);



export default OrderTypeDropDown;
