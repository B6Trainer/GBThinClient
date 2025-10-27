import {useDispatch,useSelector} from 'react-redux';
import Web3service from './web3service.jsx';
import { SUCCESS_CODE } from "../../utils/errorcodes.jsx";
import { ethers } from 'ethers';
import USDT_ABI from '../abi/ABI_ERC20.json';


const compName='USDTWeb3API';
const USDTWeb3API = () => {

    const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  
    const usdtAddress=matrixPlanInfo?.usdtAddress;
    const usdtContract = {
        address: usdtAddress,
        abi: USDT_ABI,
    }

    const {readWeb3Contracts,writeWeb3Contracts,readMultiFunctionsWeb3Contracts} = Web3service();

    const getBalance = async (address) => {       

        //Fetch if the Approval is set already for the contract
        var response = await readWeb3Contracts(usdtContract,'balanceOf',[address]);

        var usdtValue=0;     
        var usdtEtherValue=0;

        if(response.responseCode=== SUCCESS_CODE){

            var responseData=response.respObj;
                usdtValue = Number(ethers.formatEther(responseData)).toFixed(2);
                usdtEtherValue=ethers.parseEther(usdtValue)
                console.log(`${compName}: USDT value: ${usdtValue} ,  USDT WEI value: ${usdtEtherValue}`);              
        }

        return usdtValue;      
    }

    const checkAllowance = async (giverAddress,spenderAddress) => {       

        //Fetch if the Approval is set already for the contract
        var response = await readWeb3Contracts(usdtContract,'allowance',[giverAddress,spenderAddress]);

        var usdtValue=0;     
        var usdtEtherValue=0;

        if(response.responseCode=== SUCCESS_CODE){

            var responseData=response.respObj;
                usdtValue = Number(ethers.formatEther(responseData)).toFixed(2);
                usdtEtherValue=ethers.parseEther(usdtValue)
                console.log(`${compName}: USDT Allowance: ${usdtValue} ,  USDT WEI value: ${usdtEtherValue}`);              
        }

        return usdtValue;      
    }

    const getBalanceAndAllowance = async (giverAddress,spenderAddress) => {       

        const contracts = [usdtContract,usdtContract];
        const functions = ['balanceOf','allowance'];
        const params = [[giverAddress],[giverAddress,spenderAddress]];
        //Fetch if the Approval is set already for the contract
        var response = await readMultiFunctionsWeb3Contracts(contracts,functions,params);


        var usdtBalanceValue=0;    
        var usdtAllowanceValue=0;   
        
        if(response.responseCode[0]=== SUCCESS_CODE){
            var usdtEtherValue=0;
            var responseData=response.respObj[0];
                usdtBalanceValue = Number(ethers.formatEther(responseData)).toFixed(2);
                usdtEtherValue=ethers.parseEther(usdtBalanceValue)
                //console.log(`${compName}: USDT Balance: ${usdtBalanceValue} ,  USDT WEI value: ${usdtEtherValue}`);                  
        }

        if(response.responseCode[1]=== SUCCESS_CODE){
            var usdtEtherValue=0;
            var responseData=response.respObj[1];
                usdtAllowanceValue = Number(ethers.formatEther(responseData)).toFixed(2);
                usdtEtherValue=ethers.parseEther(usdtAllowanceValue)
                //console.log(`${compName}: USDT Allowance: ${usdtAllowanceValue} ,  USDT WEI value: ${usdtEtherValue}`);              
        }

        return [usdtBalanceValue,usdtAllowanceValue];      
    }

    const approveAllowance = async (spenderAddress,amount) => {       
        
        var allowanceAmount=amount+'';
        var response = await writeWeb3Contracts(usdtAddress,USDT_ABI,'approve',[spenderAddress,ethers.parseEther(allowanceAmount)]);

        return response;      
    }

    const transfer = async (receipientAddress,amount) => {       
        
        var transferAmount=amount+'';
        var response = await writeWeb3Contracts(usdtAddress,USDT_ABI,'transfer',[receipientAddress,ethers.parseEther(transferAmount)]);

        return response;      
    }


    return {
        getBalance, checkAllowance,approveAllowance,getBalanceAndAllowance,transfer
    };

}
export default USDTWeb3API;
