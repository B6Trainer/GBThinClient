import React, {useRef,forwardRef} from 'react';
import DropDown from './dropdown';
import {channelStatus_DDOptions as dropdownlist} from '../../config'

const compName='ChannelStatusDropDown';
const ChannelStatusDropDown = forwardRef(

  ({ddName,selectedValue}, ref) => {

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

    return (
      <>
          {console.log(compName+': Rendering  for : ',ddName)}
          <DropDown ref={childRef}  ddName={ddName} dd_Options={dropdownlist} selectedValue={selectedValue} />        
      </>
    );
  }

);

export default ChannelStatusDropDown;
