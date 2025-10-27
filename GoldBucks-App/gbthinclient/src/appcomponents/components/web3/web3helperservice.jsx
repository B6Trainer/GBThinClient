
import {useDispatch,useSelector} from 'react-redux';
import USDTWeb3API from './api/usdtweb3api';
import IMUSDWeb3API from './api/imusdweb3api';
import IMTransferServiceWeb3API from './api/imtransferserviceweb3api';
import { IM_USD, USDT } from './web3config';



const compName='Web3HelperService';
const Web3HelperService = () => {

    const {approveAllowance : usdtApproval, transfer : transferUSDT} = USDTWeb3API();
    const {approveAllowance : imuUSDApproval, transfer : transferIMUSD} = IMUSDWeb3API();
    const {collectPayment} =IMTransferServiceWeb3API();
    
    const approveTransferAmount = async( transferCCY, amount, spenderAddress) => {        
              
      var responseData =validateCurrency(transferCCY);

      if(responseData.responseCode !== "1"){          
          return responseData;
      }

      amount = (amount)?amount:0;	

      if(transferCCY == IM_USD){
        responseData=  await imuUSDApproval(spenderAddress,amount);   
      }else if( transferCCY == USDT){
        responseData=  await usdtApproval(spenderAddress,amount);   
      }

      return responseData;

    }

    const transferAmount = async(transferCCY, amount, receipientAddress) => {        
              
      var responseData =validateCurrency(transferCCY);

      if(responseData.responseCode !== "1"){          
          return responseData;
      }

      amount = (amount)?amount:0;	

      if(transferCCY == IM_USD){
        responseData=  await transferIMUSD(receipientAddress,amount);   
      }else if( transferCCY == USDT){
        responseData=  await transferUSDT(receipientAddress,amount);   
      }

      return responseData;

    }

    const receivePayment = async(transferCCY, amount, sourceAddress,receipientAddress,fees) => {        
              
      var responseData =validateCurrency(transferCCY);

      if(responseData.responseCode !== "1"){          
          return responseData;
      }
      
      responseData=  await collectPayment(sourceAddress,receipientAddress,amount,transferCCY,fees);   

      return responseData;

    }

    function validateCurrency (transferCCY) {

      var responseData ={
        responseCode:"1",
        responseMessage:"Web3HelperService! Default Message"
      };


      if(!transferCCY || transferCCY == null){
        
        responseData.responseCode="7000";
        responseData.responseMessage='Transfer currency received is empty: '+transferCCY;
        return responseData;
        
      }else if( !(transferCCY === IM_USD || transferCCY === USDT)){
        responseData.responseCode="7000";
        responseData.responseMessage='Invalid Transfer currency received: '+transferCCY;
        return responseData;    
      }
      return responseData;
    }

    return {
      approveTransferAmount,transferAmount,receivePayment
    };

}
export default Web3HelperService;






