import React, {useRef,forwardRef} from 'react';
import DropDown from './dropdown';
import {ccypair_Options} from '../../config'

const compName='CCYPairDropDown';
const CCYPairDropDown = forwardRef(

  ({ddName,selectedValue}, ref) => {

    const childRef = useRef(null);    
  
    const getState = () => {
  
      if (childRef.current) {
        //var val=childRef.current.getState();        
        return childRef.current.getState();
      }
  
    };
  
    // Forward the ref to the parent component
    React.useImperativeHandle(ref, () => ({
       getState,
    }));

    return (
      <>
          {console.log(compName+': Rendering  for : ',ddName)}
          <DropDown ref={childRef}  ddName={ddName} dd_Options={ccypair_Options} selectedValue={selectedValue} />        
      </>
    );
  }

);




export default CCYPairDropDown;
