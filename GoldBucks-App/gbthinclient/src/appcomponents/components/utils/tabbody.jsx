import React, {useRef, useState, useEffect} from 'react';


const compName='TabBody';
const TabBody = ({ activeTab, structure }) => {
  

  return (
    <>

      <div className="container">
      {structure.map((item, index) => (
        <div key={index}>
          {
            Object.keys(item).includes(activeTab) && item[activeTab].component
          }
        </div>
      ))}
    </div> 

    </>
  );
};

export default TabBody;
