import React, {useRef, useState, useEffect} from 'react';

const compName='KVDropDownElement';
const KVDropDownElement = ({name,compRef,displaytitle,defaultValue,editable,DropDownComp,onChange}) => {

  const [value, setValue] = useState(defaultValue);


  const handleOnChange = (target) => {
    if (onChange) {      

      onChange(target);
    }
  };


  return (
    <>                
          <div className="input-group mb-2">             
            <label className="font-weight-semi-bold p-1 mr-2">{displaytitle}: </label>   
            { 
                (editable)
                ?
                (                        
                  <DropDownComp ref={compRef}  ddName={name} 
                                selectedValue={defaultValue} 
                                onChange={handleOnChange}
                                />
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

export default KVDropDownElement;
