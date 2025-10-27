import React, {useRef, useState, useEffect} from 'react';
import TabHeader from './tabheader.jsx';
import TabBody from './tabbody.jsx';


const compName='TabComponent';
const TabComponent = (props) => {

  const defaultTab=props.defaultTab;
  const structure=props.structure;
  const pageName=props.pageName;
  const [activeTab, setActiveTab] = useState(defaultTab);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };


  return (
    
    <>

      <div className="container-fluid pt-5 mb-3">
          
          <h4 className="m-0 text-uppercase font-weight-bold">{pageName}</h4>
         
          <div className="user-profile-home">
            <TabHeader activeTab={activeTab} onTabChange={handleTabChange} structure={structure} />
            <TabBody activeTab={activeTab} structure={structure}/>
          </div>

      </div>          


    </>
  );
};

export default TabComponent;
