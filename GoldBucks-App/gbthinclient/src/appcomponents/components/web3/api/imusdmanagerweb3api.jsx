import Web3service from './web3service.jsx';
import {useDispatch,useSelector} from 'react-redux';

import { ethers } from 'ethers';

import { EMPTY_ADDRESS } from '../web3config.jsx';
import IMUSDMANAGER_ABI from '../abi/ABI_IMUSDMANAGER.json';
import AppUtil from '@/utils/helpers/apputils.jsx';


const compName='IMUSDManagerWeb3API';
const IMUSDManagerWeb3API = () => {

    const {readWeb3Contracts,writeWeb3Contracts} = Web3service();
    const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  
    const IMUSDManagerContract=matrixPlanInfo?.imManagerAddress;
    const { getWeb3Key} = AppUtil();  
 
    const buyIMUSD = async (amount) => {       
    
        var apiKey=getWeb3Key();
        if(apiKey){

            amount= validateAmount(amount);
            var response = await writeWeb3Contracts(IMUSDManagerContract,IMUSDMANAGER_ABI,'buyGBUSD',
                                                    [   
                                                        apiKey,
                                                        ethers.parseEther(amount),                                                    
                                                    ]);
    
            return response;  

        }else{
            return null;
        }
    
    }

    const sellIMUSD = async (amount) => {       
            
        var apiKey=getWeb3Key();
        if(apiKey){
        amount= validateAmount(amount);

            var response = await writeWeb3Contracts(IMUSDManagerContract,IMUSDMANAGER_ABI,'sellGBUSD',
                                                    [   
                                                        apiKey,
                                                        ethers.parseEther(amount),                                                    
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

    function validateAmount (_amount) {

        if(_amount ==null || _amount == '' || _amount == undefined){
            return '0';
        }else{
            
            return _amount;
        }
    
    }

    const mapContract = async () => {       
        
		var _usdtToken=validateAddress(matrixPlanInfo?.usdtAddress);		
		var _imUSDToken=validateAddress(matrixPlanInfo?.imUsdAddress);

        if(
            _usdtToken === EMPTY_ADDRESS ||
            _imUSDToken === EMPTY_ADDRESS            
        ){
            return null;
        }
        
        var callMethod = 'mapContracts';
        console.log(compName+' : Executing Map contract',_usdtToken,_imUSDToken,)

        var response = await writeWeb3Contracts(IMUSDManagerContract,IMUSDMANAGER_ABI,callMethod,
                                                [   
                                                    _usdtToken,
                                                    _imUSDToken,                                                    
                                                    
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

        var response = await writeWeb3Contracts(IMUSDManagerContract,IMUSDMANAGER_ABI,callMethod,
                                                [   
                                                    status,
                                                ]);

        return response;      
    }

    return {
        buyIMUSD,sellIMUSD,mapContract,setEmergencyStop
    };

}
export default IMUSDManagerWeb3API;
