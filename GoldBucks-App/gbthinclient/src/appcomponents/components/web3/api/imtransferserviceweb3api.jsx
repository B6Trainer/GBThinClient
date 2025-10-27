import Web3service from './web3service.jsx';
import {useDispatch,useSelector} from 'react-redux';

import { ethers } from 'ethers';

import { EMPTY_ADDRESS } from '../web3config.jsx';
import IM_TRANSFER_SERVICE_ABI from '../abi/ABI_IM_TRANSFER_SERVICE.json';
import AppUtil from '@/utils/helpers/apputils.jsx';


const compName='IMTransferServiceWeb3API';
const IMTransferServiceWeb3API = () => {

    const {readWeb3Contracts,writeWeb3Contracts} = Web3service();
    const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  
    const IMTransferServiceContract=matrixPlanInfo?.transferServiceAddress;
    const { getWeb3Key} = AppUtil();    
  
    const bulkTransfer = async (_sourceAddress,addressArray,amountArray,transferCCY) => {       
            
        var apiKey=getWeb3Key();
        
        if(apiKey){        
            
            if(transferCCY ==null || transferCCY == '' || transferCCY == undefined){
                var responseData ={};
                responseData.responseCode="7000";
                responseData.responseMessage="Validation Failed, Transfer currency is empty!";
                return responseData;
            }

            addressArray= validateAddressArray(addressArray);
            amountArray= validateAmountArray(amountArray);
            
            var response = await writeWeb3Contracts(IMTransferServiceContract,IM_TRANSFER_SERVICE_ABI,'bulkTransfer',
                                                    [  
                                                        apiKey, 
                                                        _sourceAddress,       
                                                        addressArray, 
                                                        amountArray,
                                                        transferCCY                                         
                                                    ]);

            return response;      
        }else{
            return null;
        }
        
    }

    const collectPayment = async (_sourceAddress,recipientAddress,amount,transferCCY,fees) => {       
            
        if(transferCCY ==null || transferCCY == '' || transferCCY == undefined){
            var responseData ={};
            responseData.responseCode="7000";
            responseData.responseMessage="Validation Failed, Transfer currency is empty!";
            return responseData;
        }

        var apiKey=getAppData(WEB3_API_KEY);
        
        if(apiKey){  

            recipientAddress= validateAddress(recipientAddress);
            amount= validateAmount(amount);
            fees= validateAmount(fees);

        
            var response = await writeWeb3Contracts(IMTransferServiceContract,IM_TRANSFER_SERVICE_ABI,'collectPayment',
                                                    [   
                                                        apiKey, 
                                                        _sourceAddress,       
                                                        recipientAddress, 
                                                        amount,
                                                        transferCCY,
                                                        fees                                         
                                                    ]);


            return response; 
        
        }else{
            var responseData ={};
            responseData.responseCode="7001";
            responseData.responseMessage="API KEY not available to connect with blockchain!";
            return responseData;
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
            
            return ethers.parseEther(String(_amount));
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
        
		var _usdtToken=validateAddress(matrixPlanInfo?.usdtAddress);
		var _imUSDToken=validateAddress(matrixPlanInfo?.imUsdAddress);
        var _imManagerContractAddress=validateAddress(matrixPlanInfo?.imManagerAddress);


        if(
            _usdtToken === EMPTY_ADDRESS ||
            _imUSDToken === EMPTY_ADDRESS ||
            _imManagerContractAddress === EMPTY_ADDRESS
        ){
            return null;
        }
        

        var callMethod = 'mapContracts';

        console.log(compName+' IMTransferService: Executing Map contract',_usdtToken,_imUSDToken,_imManagerContractAddress)

        var response = await writeWeb3Contracts(IMTransferServiceContract,IM_TRANSFER_SERVICE_ABI,callMethod,
                                                [ 
                                                    _usdtToken,
                                                    _imUSDToken,                                                    
                                                    _imManagerContractAddress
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

        var response = await writeWeb3Contracts(IMTransferServiceContract,IM_TRANSFER_SERVICE_ABI,callMethod,
                                                [   
                                                    status,
                                                ]);

        return response;      
    }

    return {
        bulkTransfer,collectPayment,mapContract,setEmergencyStop
    };

}
export default IMTransferServiceWeb3API;
