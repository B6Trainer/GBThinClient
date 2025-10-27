import Web3service from './web3service.jsx';
import {useDispatch,useSelector} from 'react-redux';

import { ethers } from 'ethers';

import { EMPTY_ADDRESS} from '../web3config.jsx';
import COM_REWARDS_ABI from '../abi/ABI_COM_REWARDS.json';
import AppUtil from '@/utils/helpers/apputils.jsx';


const compName='ComRewardsWeb3API';
const ComRewardsWeb3API = () => {

    const {readWeb3Contracts,writeWeb3Contracts} = Web3service();
    const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  
    const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
    const { getWeb3Key} = AppUtil();   
    const ComRewardsContract=matrixPlanInfo?.comRewardsAddress;
    

    const redeemCashReward = async (_memberAddress,_sponsorAddress,amount,_levelAddress,_payCCY) => {       

        if(walletInfo?.walletAddress === undefined || walletInfo?.walletAddress === null){            
            
            console.error(`${compName}: Unable to fetch details as User wallet address is empty: ` + walletInfo?.walletAddress);
            return;
        }
        
        var apiKey=getWeb3Key();
        if(apiKey){
   
            _sponsorAddress= validateAddress(_sponsorAddress);
            _memberAddress= validateAddress(_memberAddress);        
            amount= validateAmount(amount);
            _levelAddress= validateAddressArray(_levelAddress);
    
            var callMethod = 'redeemCashReward';
            
    
            var response = await writeWeb3Contracts(ComRewardsContract,COM_REWARDS_ABI,callMethod,
                                                    [   apiKey,
                                                        _memberAddress,
                                                        _sponsorAddress,                                                        
                                                        ethers.parseEther(amount),
                                                        _levelAddress
                                                    ]);
    
            return response;    

        }else{
            return null;
        }
  
    }



    function validateAddress (_address) {

        if(_address ==null || _address == '' || _address == undefined){
            return EMPTY_ADDRESS;
        }else{
            return _address;
        }
    
    }

    function validateAddressArray (_addressArray) {

        if(_addressArray ==null || _addressArray == '' || _addressArray == undefined){
            return [EMPTY_ADDRESS];
        }else{
            return _addressArray;
        }
    
    }

    function validateAmount (_amount) {

        if(_amount === null || _amount === '' || _amount === undefined){
            return '0';
        }else{
            
            return String(_amount);
        }
    
    }

    function validateAmountArray (_amountArray) {

        if(_amountArray ==null || _amountArray == '' || _amountArray == undefined){
            return ['0'];
        }else{
            //return _amountArray;
            return _amountArray.map(amount => {
                if (amount == null || amount === '' || amount === undefined) {
                    amount = '0';
                }
                return ethers.parseEther(String(amount));
            });
        }
    
    }


    const mapContract = async () => {       
        
		var _comConfigAddress=validateAddress(matrixPlanInfo?.appConfigAddress);
		var _imUSDToken=validateAddress(matrixPlanInfo?.imUsdAddress);        


        if(
            _comConfigAddress === EMPTY_ADDRESS ||
            _imUSDToken === EMPTY_ADDRESS
            
        ){
            return null;
        }
        

        var callMethod = 'mapContracts';

        console.log(compName+' mapContract : Executing Map contract',_comConfigAddress,_imUSDToken)

        var response = await writeWeb3Contracts(ComRewardsContract,COM_REWARDS_ABI,callMethod,
                                                [ 
                                                    _comConfigAddress,
                                                    _imUSDToken                                                   
                                                ]);

        return response;      
    }

    const setEmergencyStop = async (status) => {       
        
		
        if(
            status === undefined
        ){
            return null;
        }
        
        var callMethod = 'setEmergency';
        console.log(compName+' : Executing Emergency stop',status)

        var response = await writeWeb3Contracts(ComRewardsContract,COM_REWARDS_ABI,callMethod,
                                                [   
                                                    status,
                                                ]);

        return response;      
    }

    return {
        redeemCashReward,mapContract,setEmergencyStop
    };

}
export default ComRewardsWeb3API;
