import React, { useEffect, useState } from 'react'
import {useSelector,useDispatch} from 'react-redux';


export const EMPTY_ADDRESS = '0x0000000000000000000000000000000000000000';


export const status_DDOptions = [
  { code: 'A', displayValue: 'Active' },
  { code: 'S', displayValue: 'Suspend' }    
];

export const IM_USD='IMUSD';
export const USDT='USDT';






// export const VALID_CHAIN_ID=FMC_TEST_CHAIN_ID;
//export const TXN_EXPLORER=TXN_EXPLORER_FMC;
// export const MATRIX_PLAN_DETAIL = MATRIX_PLAN_DETAIL_FMC_TESTNET;




const compName='Web3Config';
const Web3Config = () => {
  
  const chaineSettingList=useSelector(state => state.appdataReducer.chainSettingListSD);
  const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  

  useEffect(() => {      
      console.log(compName+": Use effect[chaineSettingList] initialising");

  }, [chaineSettingList]);


  const getValidChain = () => {         
    //return chaineSettingList?.chainId;  
    return matrixPlanInfo?.chainid
  };

  
  const getExplorerLink = () => {         
    return chaineSettingList?.explorerlink;  
  };

  const getChainData = (key) => {     
    const envValue =chaineSettingList?.[key] ;
    return envValue;  
  };

  const getChainAllData = () => {     
    return chaineSettingList;  
  };
 
  return {
    getChainData,getChainAllData,getValidChain,getExplorerLink
  };

}
export default Web3Config;




