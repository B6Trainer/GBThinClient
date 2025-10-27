import { ENV } from '@/utils/appconfig';
import { useEffect } from 'react';
import LaunchIcon from '@mui/icons-material/Launch';

const TxnHashLink = ({ txn}) => {

  const environment = ENV;

  const TXN_EXPLORER =(environment === 'PRD')?'https://bscscan.com/tx/': 'https://testnet.bscscan.com/tx/' ;
  var fullurl = TXN_EXPLORER + txn;

  useEffect(() => {  
  }, [txn]);



  return (
    <>

            <LaunchIcon onClick={() => window.open(fullurl, '_blank')}/>
            {/* <a href={fullurl} target="_blank" >{maskedTxnHash}</a> */}

        
    </>
    
  );
};

export default TxnHashLink;
