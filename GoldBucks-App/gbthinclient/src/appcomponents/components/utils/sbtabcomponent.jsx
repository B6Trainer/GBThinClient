import { useState } from 'react';
import SBTabHeader from './sbtabheader.jsx';
import SBTabBody from './sttabbody.jsx';


const compName='SBTabComponent';
const SBTabComponent = (props) => {

  const defaultTab=props.defaultTab;
  const structure=props.structure;  
  const [activeTab, setActiveTab] = useState(defaultTab);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (    
    <>
      <SBTabHeader activeTab={activeTab} onTabChange={handleTabChange} structure={structure}  />
      <SBTabBody activeTab={activeTab} structure={structure}/>
    </>
  );
};

export default SBTabComponent;
