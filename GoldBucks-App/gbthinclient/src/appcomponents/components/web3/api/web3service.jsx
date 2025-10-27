import {useSelector} from 'react-redux';
import { SUCCESS_CODE, W3_ERROR_CODE } from "../../utils/errorcodes";
import { readContracts,writeContract,waitForTransaction } from '@wagmi/core';
const compName='Web3service';
const Web3service = () => {
    
    const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
    

    //Function to send only authorized webservice POST method call
    const readWeb3Contracts = async (contract, functionName,params) => {
        
        var responseData =validateContractReq(contract, functionName);

        if(responseData.responseCode !== "1"){
            return responseData;
        }

        console.log(`${compName}: readWeb3Contracts Reading contract on function : ${functionName} in contract: `,contract);
        try {
            
            var response = await readContracts({
                contracts: [                    
                        {
                        ...contract,
                        functionName: functionName,
                        args:params
                        },           
                ],
            });

            // Check if the response was successful
            if (response[0].status==='success') {
                responseData.respObj = response[0].result;
                responseData.responseCode=SUCCESS_CODE;
                responseData.responseMessage='Web3 read contract success';
                console.log(`${compName}:readWeb3Contracts Response received `,responseData);
                
            } else{
                console.error(`${compName}:: readWeb3Contracts Response received is invalid`,response);                
            }
                
        
        } catch (err) {
            
            if (!err?.response) {
            console.error(`${compName}:No Web3 Response`);
            responseData.responseCode='50';
            responseData.responseMessage='No Web3 Response'
            } else if (err.response?.status === 403) {
            console.error(`${compName}: Web3 Forbiden Access`);
            responseData.responseCode=err.response?.status;
            responseData.responseMessage='Web3 Forbidden Access'
            } else {
            responseData.responseCode=err.response?.status;
            responseData.responseMessage='Web3 Error'
            console.error(`${compName}: Web3 Response Error`);
            }
            
        }
        
    
        console.log(`${compName}:  Response Code : ${responseData.responseCode}
                        Response Message: ${responseData.responseMessage}`);     

        return responseData;
    }

    const readMultiFunctionsWeb3Contracts = async (contract, functionName,params) => {
        
        var responseData =validateContractReq("contract", "functionName");

        if(responseData.responseCode !== "1"){
            console.log(`${compName}: readMultiFunctionsWeb3Contracts: Reading contract request validation failed :`,responseData);
            return responseData;
        }


        try {
            
            const contracts = [];
            var contractCount=0;
            for (let i = 0; i < contract.length; i++) {

                console.log(`${compName}: readMultiFunctionsWeb3Contracts: Reading contract on function : ${functionName[i]} in contract: `,contract[i],params[i]);
                contracts.push({
                    ...contract[i],
                    functionName: functionName[i],
                    args: params[i],
                });
                contractCount++;
            }

            var response = await readContracts({contracts: contracts,});

            var respObj = [];
            var responseCode = [];
            var responseMessage = [];

            for (let i = 0; i < contractCount; i++) {
                // Check if the response was successful
                if (response[i].status==='success') {
                    respObj[i] = response[i].result;
                    responseCode[i]=SUCCESS_CODE;
                    responseMessage[i]='Web3 read contract success';
                } else{
                    respObj[i] = '';
                    responseCode[i]=W3_ERROR_CODE;
                    responseMessage[i]='Web3 read contract failed';
                    console.error(`${compName}:: readMultiFunctionsWeb3Contracts Response received is invalid`,response[i]);                
                }
            }
          
            responseData.respObj = respObj;
            responseData.responseCode=responseCode;
            responseData.responseMessage=responseMessage;

            console.log(`${compName}:readMultiFunctionsWeb3Contracts Response received `,responseData);
        
        } catch (err) {
            
            if (!err?.response) {
            console.error(`${compName}:No Web3 Response`);
            responseData.responseCode='50';
            responseData.responseMessage='No Web3 Response'
            } else if (err.response?.status === 403) {
            console.error(`${compName}: Web3 Forbiden Access`);
            responseData.responseCode=err.response?.status;
            responseData.responseMessage='Web3 Forbidden Access'
            } else {
            responseData.responseCode=err.response?.status;
            responseData.responseMessage='Web3 Error'
            console.error(`${compName}: Web3 Response Error`);
            }
            
        }
        
    
        console.log(`${compName}:  Response Code : ${responseData.responseCode}
                        Response Message: ${responseData.responseMessage}`);     

        return responseData;
    }



    function validateContractReq (contract, functionName) {

        var responseData ={
            responseCode:"1",
            responseMessage:"Web3Service! Default Message"
        };
        
        if(contract ==null || contract == '' || contract == undefined){
            responseData.responseCode="900";
            responseData.responseMessage="Web3service App Error! contract address is empty!";
            return responseData;
        }

        if(functionName ==null || functionName == '' || functionName == undefined){
            responseData.responseCode="901";
            responseData.responseMessage="Web3service App Error! contract function is empty!";
            return responseData;
        }

        if(!walletInfo || !walletInfo.validChain){
            responseData.responseCode="902";
            responseData.responseMessage="Invalid chain is connected. Please connect to valid chain";
            return responseData;
        }

        return responseData;
    }



    const writeWeb3Contracts = async (contract, ABI, functionName,params) => {
        
        var responseData =validateContractReq(contract, functionName);

        if(responseData.responseCode !== "1"){
            return responseData;
        }

        console.log(`${compName}: writeWeb3Contracts Writing contract in function : ${functionName} of contract: `,contract);

        try {

            var result = await writeContract({
                                    address: contract, 
                                    abi: ABI, 
                                    functionName: functionName,
                                    args: params, });

            const resultTr = await waitForTransaction({ hash: result.hash,  })

            if(resultTr.status=='success'){

                var result={
                    txnHash : resultTr.transactionHash,
                    gasFeeUsed: resultTr.cumulativeGasUsed,
                };

                responseData.respObj = result;
                responseData.responseCode=SUCCESS_CODE;
                responseData.responseMessage='Web3 write contract successful';
                console.log(`${compName}:writeWeb3Contracts Response received `,resultTr);
                
            } else{                
                responseData.responseCode=903;
                responseData.responseMessage='Web3 write contract failed';
                console.error(`${compName}: writeWeb3Contracts Response received is invalid`,resultTr);                
            }
                
        
        } catch (err) {
            console.error(`${compName}: writeWeb3Contracts transaction failed`,err?.message);  
            if (err?.details) {
            console.error(`${compName}:No Web3 Response`);
            responseData.responseCode='50';
            responseData.responseMessage=err?.details;
            }if (err?.shortMessage) {
                console.error(`${compName}:No Web3 Response`);
                responseData.responseCode='51';
                responseData.responseMessage=err?.shortMessage;
            } else {
            responseData.responseCode=err.response?.status;
            responseData.responseMessage='Web3 Error'
            console.error(`${compName}: Web3 Response Error`);
            }
            
        }
        
    
        console.log(`${compName}:  Response Code : ${responseData.responseCode}
                        Response Message: ${responseData.responseMessage}`);     

        return responseData;
    }


    return {readWeb3Contracts,writeWeb3Contracts,readMultiFunctionsWeb3Contracts};
  };


  export default Web3service;
