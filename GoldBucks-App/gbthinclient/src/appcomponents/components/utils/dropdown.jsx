import React, { useState, useEffect,forwardRef} from 'react';

const compName='DropDown';
const DropDown = forwardRef(

  (props,ref) => {

    const {id,ddName, dd_Options,selectedValue,onChange,isEditable}=props;

    const [selectedDDValue, setSelectedDDValue] = useState(selectedValue || '');  

    const disabled=(isEditable && isEditable==false)?`disabled`:``;
  
    useEffect(() => {
    
    }, [selectedDDValue]);
  
    const handleDropdownChange = (event) => {
      
      const selectedOption = dd_Options.find(option => option.code === event.target.value);
      if (selectedOption) {        
        setSelectedDDValue(selectedOption.code); 
        
        if(onChange){
          onChange(selectedOption.code, event.target.value,
                  selectedOption.displayValue,
                  ddName,id)
        }
  
      } else {      
        console.log(compName+": Invalid Value selected in dropdown: "+ddName,event.target.name);
      }
  
    };
  
    const getState = () => {
      return selectedDDValue;
    };
  
    // Forward the ref to the parent component
    React.useImperativeHandle(ref, () => ({
      getState,
    }));
  
    return (
      <>
          
  
          <select  className="form-control form-control-sm"  id={id} name={ddName}  
                  onChange={handleDropdownChange} 
                  value={selectedDDValue}
                  disabled={disabled}
                  >
          
                        <option value="">Select...</option>
                        {
                        
                          dd_Options.map(ddOption => (
                            <option key={ddOption.code} value={ddOption.code}>
                              {ddOption.displayValue}
                            </option>                          
                          ))
                        
                        }
          </select>
          
      </>
    );
  }
  

);


export default DropDown;
