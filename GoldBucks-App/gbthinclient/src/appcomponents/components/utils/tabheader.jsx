import React, {useRef, useState, useEffect} from 'react';


import { ArrowClockwise, ChevronDoubleDown, ChevronDoubleUp} from 'react-bootstrap-icons'

const compName='TabHeader';
const TabHeader = ({ activeTab, onTabChange , structure }) => {
  

  return (
    <>
      {console.log(compName+': Rendering : ',structure)}
      <div className="container mt-3 mb-3">

      {structure.map((item, index) => (
        <>
          {Object.entries(item).map(([key, value]) => (
            <button className={`ml-auto mr-auto ml-md-0 mt-1 mr-1 btn primary-button aos-init aos-animate 
                                ${activeTab === key ? 'active' : ''}`}
              key={key}
              onClick={() => onTabChange(key)}              
            >
              {value.displayValue}
            </button>
          ))}
        </>
      ))}

      </div>

    </>
  );
};

export default TabHeader;
