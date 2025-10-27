import React, {useRef, useState, useEffect} from 'react';

const compName='KVTextBoxElement';
const KVTextBoxElement = ({name,compRef,displaytitle,defaultValue,editable,onClick,onBlur}) => {


  const handleInputClick = (e) => {
    if (onClick) {        
      var target={name:name,value:e.target.value}
      onClick(target);
    }
  };

  const handleInputBlur = (e) => {
    if (onBlur) {      
      var target={name:name,
                  value:e.target.value}
      onBlur(target);
    }
  };



  return (
    <>                
          <div  className="input-group mb-2">             
            <label className="font-weight-semi-bold  mr-2">{displaytitle}: </label>   
            { 
                (editable)
                ?
                (                        
                  <>
                  <input name={name} className="form-control form-control-sm" type="text"                  
                  onBlur={handleInputBlur} onClick={handleInputClick} defaultValue={defaultValue} />
                  </>    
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

export default KVTextBoxElement;
