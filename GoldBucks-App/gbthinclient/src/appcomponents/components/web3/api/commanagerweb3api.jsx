import Web3service from './web3service.jsx';
import {useDispatch,useSelector} from 'react-redux';

import { ethers } from 'ethers';
import {EMPTY_ADDRESS} from '../web3config.jsx';
import COM_MANAGER_ABI from '../abi/ABI_COM_MANAGER.json';
import AppUtil from '@/utils/helpers/apputils.jsx';

const compName='ComManagerWeb3API';
const ComManagerWeb3API = () => {

    const {readWeb3Contracts,writeWeb3Contracts} = Web3service();
    const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  
    const comManagerContract=matrixPlanInfo?.comManagerAddress;
    const { getWeb3Key} = AppUtil();    


    const joinMember = async (_sourceAddress,_sponsorAddress,_memberAddress,amount,_levelAddress,_payCCY) => {       
        
        var apiKey=getWeb3Key();
        if(apiKey){

            _sourceAddress= validateAddress(_sourceAddress);
            _sponsorAddress= validateAddress(_sponsorAddress);
            _memberAddress= validateAddress(_memberAddress);        
            amount= validateAmount(amount);
            _levelAddress= validateAddressArray(_levelAddress);

            var callMethod = null;

            if("USDT" == _payCCY){
                callMethod = 'registerMemberByUSDT';
            }

            if("IMUSD" == _payCCY){
                callMethod = 'registerMemberByIMUSD';
            }

            var response = await writeWeb3Contracts(comManagerContract,COM_MANAGER_ABI,callMethod,
                                                    [   apiKey,
                                                        _sourceAddress,
                                                        _sponsorAddress,
                                                        _memberAddress,
                                                        ethers.parseEther(amount),
                                                        _levelAddress
                                                    ]);

            return response;      

        }else{
            return null;
        }
    }

    const topUpMember = async (_sourceAddress,_sponsorAddress,_memberAddress,_parentAddressArray,
                                amount,_levelAddress,_payCCY) => {       
       
        var apiKey=getAppData(WEB3_API_KEY);
        if(apiKey){
            _sourceAddress= validateAddress(_sourceAddress);
            _sponsorAddress= validateAddress(_sponsorAddress);
            _memberAddress= validateAddress(_memberAddress);
            _parentAddressArray= validateAddressArray(_parentAddressArray);
            amount= validateAmount(amount);
            _levelAddress= validateAddressArray(_levelAddress);

            var callMethod = null;

            if("USDT" == _payCCY){
                callMethod = 'topupMemberByUSDT';
            }

            if("IMUSD" == _payCCY){
                callMethod = 'topupMemberByIMUSD';
            }

            var response = await writeWeb3Contracts(comManagerContract,COM_MANAGER_ABI,callMethod,
                                                    [   
                                                        apiKey,
                                                        _sourceAddress,
                                                        _sponsorAddress,
                                                        _memberAddress,
                                                        _parentAddressArray,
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

        if(_amount ==null || _amount == '' || _amount == undefined){
            return '0';
        }else{
            return _amount;
        }
    
    }

    const mapContract = async () => {       
        
        
		var _configContractAddress=validateAddress(matrixPlanInfo?.appConfigAddress);
		var _usdtToken=validateAddress(matrixPlanInfo?.usdtAddress);
		var _imManagerContractAddress=validateAddress(matrixPlanInfo?.imManagerAddress);
		var _imUSDToken=validateAddress(matrixPlanInfo?.imUsdAddress);


        if(_configContractAddress === EMPTY_ADDRESS ||
            _usdtToken === EMPTY_ADDRESS ||
            _imUSDToken === EMPTY_ADDRESS ||
            _imManagerContractAddress === EMPTY_ADDRESS
        ){
            return null;
        }
        

        var callMethod = 'mapContracts';

        console.log('CommManager: Executing Map contract',_configContractAddress,_usdtToken,_imUSDToken,_imManagerContractAddress)

        var response = await writeWeb3Contracts(comManagerContract,COM_MANAGER_ABI,callMethod,
                                                [   _configContractAddress,
                                                    _usdtToken,
                                                    _imUSDToken,                                                    
                                                    _imManagerContractAddress
                                                ]);

        return response;      
    }


    return {
         topUpMember,joinMember,mapContract
    };

}
export default ComManagerWeb3API;
