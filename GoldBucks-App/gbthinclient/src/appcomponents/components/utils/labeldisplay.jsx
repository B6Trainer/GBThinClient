import React, {useRef, useState, useEffect} from 'react';


import {  PlusSquare , Upload , SkipBackwardFill, ChevronDoubleRight} from 'react-bootstrap-icons'


const compName='LabelDisplay';
const LabelDisplay = ({displayName,displayValue}) => {

  return (
    <>                
          <div className="form-row">                      
              <h6 className="font-weight-bold mb-0">{displayName}<ChevronDoubleRight/></h6>
              {/* <p className="font-weight-bold mb-0" >{displayName}<ChevronDoubleRight/></p> */}
              <p className="text-secondary font-weight-medium text-decoration-none" >
                     {displayValue}</p>
          </div>
    </>
  );
}

export default LabelDisplay;
