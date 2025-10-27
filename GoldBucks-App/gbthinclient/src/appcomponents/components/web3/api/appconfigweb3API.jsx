import Web3service from './web3service.jsx';
import {useDispatch,useSelector} from 'react-redux';
import { SUCCESS_CODE } from "../../utils/errorcodes.jsx";
import { ethers } from 'ethers';

import ABI from '@appcomponents/web3/abi/ABI_APP_CONFIG.json';
import { EMPTY_ADDRESS } from '../web3config.jsx';


const compName='AppConfigWeb3API';
const AppConfigWeb3API = () => {

    const {readWeb3Contracts,writeWeb3Contracts,readMultiFunctionsWeb3Contracts} = Web3service();
    const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  
    const contractAddress=matrixPlanInfo?.appConfigAddress;


    const contractConfig = (contractAddress && contractAddress != null)?
    (
        {
            address: contractAddress,
            abi: ABI,
        }
    ):
    (null)
    

    const getOwner = async () => {       

        
        var response = await readWeb3Contracts(contractConfig,'owner');

        var OwnerAddress=null;
        if(response.responseCode=== SUCCESS_CODE){

            var responseData=response.respObj;
            OwnerAddress=responseData;
            console.log(`${compName}: Owner of APP config Contract : `,responseData);              
        }

        return OwnerAddress;      
    }

    const getWalletDetails = async () => {       

        if(contractConfig == null){
                console.warn(`${compName}: Contract configuration is not initialised`);   
                return {};
        }

        const contracts = [contractConfig,contractConfig,contractConfig,contractConfig,contractConfig,contractConfig];
        const functions = ['owner','minimumDepositForMembers','minimumTopUpAmountMembers',
                            'companyWallet','tradingWallet','founderWallet'
                            ];
        const params = [];

        var response = await readMultiFunctionsWeb3Contracts(contracts,functions,params);

        var OwnerAddress;
        var CompanyWallet;
        var TradingWallet;
        var FounderWallet;

        if(response.responseCode[0] === SUCCESS_CODE){            
            OwnerAddress=response.respObj[0];                              
        }
        if(response.responseCode[3] === SUCCESS_CODE){            
            CompanyWallet=response.respObj[3];                   
        }
        if(response.responseCode[4] === SUCCESS_CODE){            
            TradingWallet=response.respObj[4];                   
        }
        if(response.responseCode[5 ]=== SUCCESS_CODE){            
            FounderWallet=response.respObj[5];                   
        }
        
        var minDepositValue=0;    
        var minTopupValue=0;   
        
        if(response.responseCode[1]=== SUCCESS_CODE){
            var etherValue=0;
            var responseData=response.respObj[1];
                minDepositValue = Number(ethers.formatEther(responseData)).toFixed(2);
                etherValue=ethers.parseEther(minDepositValue)
                //console.log(`${compName}: Depo Balance: ${minDepositValue} ,  Depo WEI value: ${etherValue}`);                  
        }

        if(response.responseCode[2]=== SUCCESS_CODE){
            var etherValue=0;
            var responseData=response.respObj[2];
            minTopupValue = Number(ethers.formatEther(responseData)).toFixed(2);
                etherValue=ethers.parseEther(minTopupValue)
                //console.log(`${compName}: Topup Allowance: ${minTopupValue} ,  Topup WEI value: ${etherValue}`);              
        }

        //return [OwnerAddress,minDepositValue,minTopupValue,CompanyWallet,TradingWallet,FounderWallet];  

        return {
            owner_address :OwnerAddress,
            min_deposit :minDepositValue,
            min_topup :minTopupValue,
            company_wallet :CompanyWallet,
            trading_wallet :TradingWallet,
            founder_wallet :FounderWallet,
        }

    }


    const updateAdminWallets = async (_companyWalletAddress,_tradingWalletAddress,_founderWalletAddress) => {       

        if(!contractAddress || contractAddress == null){
            console.warn(`${compName}: Contract Address is not initialised`);   
            return {};
        }
        
        _companyWalletAddress= validateAddress(_companyWalletAddress);
        _tradingWalletAddress= validateAddress(_tradingWalletAddress);
        _founderWalletAddress= validateAddress(_founderWalletAddress);        


        var response = await writeWeb3Contracts(contractAddress,ABI,'updateAdminWalletAddresses',
                                                [   _companyWalletAddress,
                                                    _tradingWalletAddress,
                                                    _founderWalletAddress,
                                                ]);

        return response;      
    }

    function validateAddressArray (_addressArray) {

        if(_addressArray ==null || _addressArray == '' || _addressArray == undefined){
            return [EMPTY_ADDRESS];
        }else{
            return _addressArray;
        }
    
    }

    function validateAddress (_address) {

        if(_address ==null || _address == '' || _address == undefined){
            return EMPTY_ADDRESS;
        }else{
            return _address;
        }
    
    }

    return {
        getOwner,getWalletDetails,updateAdminWallets
    };

}
export default AppConfigWeb3API;
