import {useDispatch,useSelector} from 'react-redux';
import Web3service from './web3service.jsx';
import { SUCCESS_CODE } from "../../utils/errorcodes.jsx";
import { ethers } from 'ethers';
import ERC20_ABI from '../abi/ABI_ERC20.json';


const compName='IMUSDWeb3API';
const IMUSDWeb3API = () => {

    const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  
    const imUsdAddress=matrixPlanInfo?.imUsdAddress;
    const imUSDContract = {
        address: imUsdAddress,
        abi: ERC20_ABI,
    }

    const {readWeb3Contracts,writeWeb3Contracts,readMultiFunctionsWeb3Contracts} = Web3service();

    const getBalance = async (address) => {       

        //Fetch if the Approval is set already for the contract
        var response = await readWeb3Contracts(imUSDContract,'balanceOf',[address]);

        var usdtValue=0;     
        var usdtEtherValue=0;

        if(response.responseCode === SUCCESS_CODE){

            var responseData=response.respObj;
                usdtValue = Number(ethers.formatEther(responseData)).toFixed(2);
                usdtEtherValue=ethers.parseEther(usdtValue)
                console.log(`${compName}: USDT value: ${usdtValue} ,  USDT WEI value: ${usdtEtherValue}`);              
        }

        return usdtValue;      
    }

    const checkAllowance = async (giverAddress,spenderAddress) => {       

        //Fetch if the Approval is set already for the contract
        var response = await readWeb3Contracts(imUSDContract,'allowance',[giverAddress,spenderAddress]);

        var allowanceValue=0;     
        var allowanceEtherValue=0;

        if(response.responseCode=== SUCCESS_CODE){

            var responseData=response.respObj;
                allowanceValue = Number(ethers.formatEther(responseData)).toFixed(2);
                allowanceEtherValue=ethers.parseEther(allowanceValue)
                console.log(`${compName}: Allowance: ${allowanceValue} ,  WEI value: ${allowanceEtherValue}`);              
        }

        return allowanceValue;      
    }

    const getBalanceAndAllowance = async (giverAddress,spenderAddress) => {       

        const contracts = [imUSDContract,imUSDContract];
        const functions = ['balanceOf','allowance'];
        const params = [[giverAddress],[giverAddress,spenderAddress]];
        

        var response = await readMultiFunctionsWeb3Contracts(contracts,functions,params);

        var balanceValue=0;    
        var allowanceValue=0;   
        
        if(response.responseCode[0]=== SUCCESS_CODE){
            var usdtEtherValue=0;
            var responseData=response.respObj[0];
                balanceValue = Number(ethers.formatEther(responseData)).toFixed(2);
                usdtEtherValue=ethers.parseEther(balanceValue)
                
        }

        if(response.responseCode[1]=== SUCCESS_CODE){
            var usdtEtherValue=0;
            var responseData=response.respObj[1];
                allowanceValue = Number(ethers.formatEther(responseData)).toFixed(2);
                usdtEtherValue=ethers.parseEther(allowanceValue)
                
        }

        return [balanceValue,allowanceValue];      
    }

    const approveAllowance = async (spenderAddress,amount) => {       
        
        var allowanceAmount=amount+'';
        var response = await writeWeb3Contracts(imUsdAddress,ERC20_ABI,'approve',[spenderAddress,ethers.parseEther(allowanceAmount)]);

        return response;      
    }

    const transfer = async (receipientAddress,amount) => {       
        
        var transferAmount=amount+'';
        var response = await writeWeb3Contracts(imUsdAddress,ERC20_ABI,'transfer',[receipientAddress,ethers.parseEther(transferAmount)]);

        return response;      
    }

    const getSummary = async (giverAddress,spenderAddress) => {       

        const contracts = [imUSDContract,imUSDContract];
        const functions = ['balanceOf','balanceOf'];
        const params = [[giverAddress],[giverAddress,spenderAddress]];
        

        var response = await readMultiFunctionsWeb3Contracts(contracts,functions,params);

        var balanceValue=0;    
        var allowanceValue=0;   
        
        if(response.responseCode[0]=== SUCCESS_CODE){
            var usdtEtherValue=0;
            var responseData=response.respObj[0];
                balanceValue = Number(ethers.formatEther(responseData)).toFixed(2);
                usdtEtherValue=ethers.parseEther(balanceValue)
                
        }

        if(response.responseCode[1]=== SUCCESS_CODE){
            var usdtEtherValue=0;
            var responseData=response.respObj[1];
                allowanceValue = Number(ethers.formatEther(responseData)).toFixed(2);
                usdtEtherValue=ethers.parseEther(allowanceValue)
                
        }

        return [balanceValue,allowanceValue];      
    }


    return {
        getBalance, checkAllowance,approveAllowance,getBalanceAndAllowance,transfer
    };

}
export default IMUSDWeb3API;
