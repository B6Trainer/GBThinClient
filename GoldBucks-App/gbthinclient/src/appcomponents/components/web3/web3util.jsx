import Provider from "@/store";
import TransactionLinkComponent from "./TransactionLinkComponent";
import ReactDOMServer from 'react-dom/server';


export const maskWalletAddress = (walletAddress)=> {

  if (walletAddress == undefined) {
    return '';
  }

  if (typeof walletAddress !== 'string') {
    throw new Error('Wallet Address must be a string');
  }

  if (walletAddress.length < 10) {
    throw new Error('Wallet address must have at least 10 characters');
  }

  const firstFive = walletAddress.slice(0, 5);
  const lastFive = walletAddress.slice(-5);
  const middleAsterisks = "*******";

  return `${firstFive}${middleAsterisks}${lastFive}`;
}


export const maskTXNHash = (txnHash)=> {

  if (txnHash == undefined) {
    return '';
  }

  if (typeof txnHash !== 'string') {
    throw new Error('Txn Hash must be a string');
  }

  if (txnHash.length < 10) {
    throw new Error('Txn Hash must have at least 10 characters');
  }

  const firstFive = txnHash.slice(0, 5);
  const lastFive = txnHash.slice(-5);
  const middleAsterisks = "*******";

  return `${firstFive}${middleAsterisks}${lastFive}`;
}


export const constructTxnLink = (txn) => {

  
  var maskedTxnHash=maskTXNHash(txn);
  
  var constructedHashLink=ReactDOMServer.renderToStaticMarkup(
    <Provider >
    <TransactionLinkComponent txn={txn} maskedTxnHash={maskedTxnHash} />
    </Provider>
  );
  //`<a href="${fullurl}" target="_blank" class="no-decoration">${maskedTxnHash}</a>`;
  
  
  return constructedHashLink;

}

export const  validateWalletAddress= (address) => {
  // Check if the address is a string and has the correct length
  if (typeof address !== 'string' || address.length !== 42) {
    return 'Invalid Address length';
  }

  // Check if the address starts with '0x'
  if (!address.startsWith('0x')) {
    return 'Invalid Format, should start with 0x';
  }

  // Check if the remaining characters are hexadecimal
  const hexChars = address.slice(2);
  if (!/^[0-9a-fA-F]+$/.test(hexChars)) {
    return 'Invalid hexa format';
  }

  // If all checks pass, the address is considered valid
  return null;
}

export const  validatePrivateKey= (address) => {
 

  // Check if the address starts with '0x'
  if (address.startsWith('0x')) {
     // Check if the address is a string and has the correct length
     if (typeof address !== 'string' || address.length !== 66) {
      return 'Invalid Key length';
    }
  }else{
     // Check if the address is a string and has the correct length
      if (typeof address !== 'string' || address.length !== 64) {
        return 'Invalid Key length';
      }
  }

  // Check if the remaining characters are hexadecimal
  const hexChars = address.slice(2);
  if (!/^[0-9a-fA-F]+$/.test(hexChars)) {
    return 'Invalid hexa format';
  }

  // If all checks pass, the key is considered valid
  return null;
}
