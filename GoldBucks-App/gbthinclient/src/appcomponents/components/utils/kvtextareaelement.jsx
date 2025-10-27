import React, {useRef, useState, useEffect} from 'react';

const compName='KVTextAreaElement';
const KVTextAreaElement = ({name,compRef,displaytitle,defaultValue,editable,onClick,onBlur}) => {

  const [value, setValue] = useState(defaultValue);
  //const compRef = useRef(null);   


  const handleInputClick = (e) => {
    if (onClick) {      
      //var compValue=(compRef.current) ?compRef.current.getState():value ;  
      var target={name:name,value:e.target.value}
      onClick(target);
    }
  };

  const handleInputBlur = (e) => {
    if (onBlur) {
      //var compValue=(compRef.current) ?compRef.current.getState():value ;  
      var target={name:name,
                  value:e.target.value}
      onBlur(target);
    }
  };



  return (
    <>                
          <div className="input-group mb-2">             
            <label className="font-weight-semi-bold mr-2">{displaytitle}: </label>   
            { 
                (editable)
                ?
                (                        
                      
                  <textarea className="form-control form-control-sm" placeholder="Enter your value here"
                      name={name} id={name} 
                      onBlurCapture={handleInputBlur} 
                      onClick={handleInputClick}
                      defaultValue={defaultValue}>
                  </textarea>

                )
                :
                (
                  <span>{defaultValue}</span>
                )
            }
          </div>
    </>
  );
}

export default KVTextAreaElement;
