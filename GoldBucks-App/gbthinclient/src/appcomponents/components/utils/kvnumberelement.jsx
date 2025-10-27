import React, {useRef, useState, useEffect} from 'react';

const compName='KVNumberElement';
const KVNumberElement = (props) => {

  const name=props.name;
  const displaytitle=props.displaytitle;;
  const defaultValue=props.defaultValue;
  const editable=props.editable;
  const onClick=props.onClick;
  const onBlur=props.onBlur;
  const min=props.min;
  const max=props.max;
  const step=props.step;


  const [value, setValue] = useState(defaultValue);
  const compRef = useRef(null);   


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
                  <input name={name} className="form-control form-control-sm" type="number"
                  max={max} min={min} step={step}
                  onBlur={handleInputBlur} onClick={handleInputClick} defaultValue={defaultValue}  required="required"/>
                )
                :
                (
                  <span>{defaultValue.toLocaleString()}</span>
                )
            }
          </div>
    </>
  );
}

export default KVNumberElement;
