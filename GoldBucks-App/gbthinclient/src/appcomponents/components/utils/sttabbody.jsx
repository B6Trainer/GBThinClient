

const compName='SBTabBody';
const SBTabBody = ({ activeTab, structure }) => {
  

  return (
    <>
     
      {structure.map((item, index) => (
        <div key={index}>
          {
            item.code === activeTab && item.component
          }
        </div>
      ))}
    

    </>
  );
};

export default SBTabBody;
