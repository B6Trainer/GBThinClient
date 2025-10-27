
import {useDispatch,useSelector} from 'react-redux';

import USDTWeb3API from '../web3/api/usdtweb3api.jsx';
import IMUSDWeb3API from '../web3/api/imusdweb3api.jsx';


const compName='FunctionalUtil';
const FunctionalUtil = () => {

 
    const {approveAllowance : usdtApproval, getBalanceAndAllowance : checkUSDTBA} = USDTWeb3API();
	const {approveAllowance : imuUSDApproval, getBalanceAndAllowance : checkIMUSDBA} = IMUSDWeb3API();

    const fetchAllowanceAndBalanceData = async (walletAddress,spenderAddress) => {

        var dataSet={
            'usdt_value':0.0,
            'usdt_allowance':0.0,
            'imusd_value':0.0,
            'imusd_allowance':0.0,
        }
       
		if(walletAddress === undefined || walletAddress === null || walletAddress === ''){			
			console.error(`${compName}: Unable to fetch details as Owner wallet address is empty: ` + walletAddress);
			return dataSet;
		}

        if(spenderAddress === undefined || spenderAddress === null || spenderAddress === ''){			
			console.error(`${compName}: Unable to fetch details as Spender address is empty: ` + spenderAddress);
			return dataSet;
		}
		
			
        var imUSDValues=  await checkIMUSDBA(walletAddress,spenderAddress);   
        var imUSDBalance=(imUSDValues[0])?imUSDValues[0]:0;
        var imUSDAllowance=(imUSDValues[1])?imUSDValues[1]:0;
    
        var usdtValues=  await checkUSDTBA(walletAddress,spenderAddress);   
        var usdtBalance=(usdtValues[0])?usdtValues[0]:0;
        var usdtAllowance=(usdtValues[1])?usdtValues[1]:0;
    
        dataSet.imusd_value=imUSDBalance;
        dataSet.imusd_allowance=imUSDAllowance;
        dataSet.usdt_value=usdtBalance;
        dataSet.usdt_allowance=usdtAllowance;
    
        return dataSet;
	
	}

    const processNodeLevelMapping = (nodeLevelMappingDTOList) => {
        const parentLevelNodeArray = [];
        const parentLevelNodeIdArray = [];
        var parentNodeDTO = null;

        nodeLevelMappingDTOList.forEach(item => {
          parentLevelNodeArray.push(item.parent_node_dto.node_wallet_address);
          parentLevelNodeIdArray.push(item.parent_node_dto.id);
          console.log(`${compName}: Parent level active nodes: ${item.parent_node_dto.id}  level: ${item.node_level_mapping_dto.parent_level}`);
      
          if (item.node_level_mapping_dto.parent_level === 1) {
            parentNodeDTO=item.parent_node_dto;
          }
        });
      
        return { parentLevelNodeArray, parentLevelNodeIdArray,parentNodeDTO };
      };

    return {
        fetchAllowanceAndBalanceData,processNodeLevelMapping
    };

}
export default FunctionalUtil;
