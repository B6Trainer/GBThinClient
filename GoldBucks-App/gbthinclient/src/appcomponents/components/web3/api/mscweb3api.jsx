import Web3service from './web3service.jsx';
import {useDispatch,useSelector} from 'react-redux';

import { ethers } from 'ethers';
import { MSC_ABI,EMPTY_ADDRESS } from '../web3config.jsx';

const compName='MSCTWeb3API';
const MSCTWeb3API = () => {

    const {readWeb3Contracts,writeWeb3Contracts} = Web3service();
    const matrixPlanInfo = useSelector(state => state.appdataReducer.matrixPlanSD);  
    const matrixContract=matrixPlanInfo?.mscAddress;

    const joinMember = async (_usdtSourceAddress,_sponsorAddress,_memberAddress,amount,_levelAddress) => {       
        
        _usdtSourceAddress= validateAddress(_usdtSourceAddress);
        _sponsorAddress= validateAddress(_sponsorAddress);
        _memberAddress= validateAddress(_memberAddress);        
        amount= validateAmount(amount);
        _levelAddress= validateAddressArray(_levelAddress);

        var response = await writeWeb3Contracts(matrixContract,MSC_ABI,'registerMember',
                                                [   _usdtSourceAddress,
                                                    _sponsorAddress,
                                                    _memberAddress,
                                                    ethers.parseEther(amount),
                                                    _levelAddress
                                                ]);

        return response;      
    }

    const topUpMember = async (_usdtSourceAddress,_sponsorAddress,_memberAddress,_parentAddressArray,amount,_levelAddress) => {       
       
        _usdtSourceAddress= validateAddress(_usdtSourceAddress);
        _sponsorAddress= validateAddress(_sponsorAddress);
        _memberAddress= validateAddress(_memberAddress);
        _parentAddressArray= validateAddressArray(_parentAddressArray);
        amount= validateAmount(amount);
        _levelAddress= validateAddressArray(_levelAddress);

        var response = await writeWeb3Contracts(matrixContract,MSC_ABI,'topupMember',
                                                [   _usdtSourceAddress,
                                                    _sponsorAddress,
                                                    _memberAddress,
                                                    _parentAddressArray,
                                                    ethers.parseEther(amount),
                                                    _levelAddress
                                                ]);

        return response;      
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


    return {
         topUpMember,joinMember
    };

}
export default MSCTWeb3API;
