import SplitButton from '@/utils/elements/SplitButton';

import Stack from '@mui/material/Stack';

const compName='SBTabHeader';
const SBTabHeader = ({ activeTab, onTabChange , structure ,reload }) => {
  

  return (
    <>
      
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        
        <SplitButton OptionsList={structure} handleMenuItemClick={onTabChange} DefaultValue={activeTab}/> 

      </Stack>


    </>
  );
};

export default SBTabHeader;
