import { ENV } from '@/utils/appconfig';
import { useEffect } from 'react';


const TransactionLinkComponent = ({ txn ,maskedTxnHash}) => {

  const environment = ENV;

  //const chaineSettingList=useSelector(state => state.appdataReducer.chainSettingListSD);
  //const {getExplorerLink} = Web3Config();  
  //const TXN_EXPLORER =chaineSettingList?.explorerlink;
  const TXN_EXPLORER =(environment === 'PRD')?'https://bscscan.com/tx/': 'https://testnet.bscscan.com/tx/' ;
  //var maskedTxnHash = maskTXNHash(txn);
  var fullurl = TXN_EXPLORER + txn;

  useEffect(() => {
  
  }, [txn]);

  return (
    <>

            <a href={fullurl} target="_blank" >{maskedTxnHash}</a>

        
    </>
    
  );
};

export default TransactionLinkComponent;
