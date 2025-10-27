import CryptoJS from 'crypto-js';
//import { URL_ENCRYPT_KEY } from '../appconfig';
import AppUtil from './apputils';

//const secretKey = URL_ENCRYPT_KEY;


// URL-safe base64 encoding
const base64urlEncode = (str) => {
  return str.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

// URL-safe base64 decoding
const base64urlDecode = (str) => {
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) {
    str += '=';
  }
  return str;
};



const compName='CryptoHelper';
const CryptoHelper = () => {

  const {getEncoderKey} = AppUtil();

  useEffect(() => {      
      console.log(compName+": Use effect[] initialising");

  }, []);

  const encrypt = (value) => {
    const encrypted = CryptoJS.AES.encrypt(value.toString(), getEncoderKey()).toString();
    return base64urlEncode(encrypted);
  };
  
  const decrypt = (encryptedValue) => {
    const encrypted = base64urlDecode(encryptedValue);
    const bytes = CryptoJS.AES.decrypt(encrypted, getEncoderKey());
    return bytes.toString(CryptoJS.enc.Utf8);
  };

  return {
    encrypt,decrypt
  };

}
export default CryptoHelper;
