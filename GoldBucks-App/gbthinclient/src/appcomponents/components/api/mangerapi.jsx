import * as URL from "./URL.jsx";
import Webservice from './webservice.jsx';

const compName='ManagerAPI';
const ManagerAPI = () => {

    const {securedPrivatePost,securedPrivateFilePost} = Webservice();

    const addGoldRate = async (bodyContent) => {       
        return await send(URL.MAN_ADD_GOLD_RATE, bodyContent);      
    }

    
    const fetchGoldRateList = async (bodyContent) => {       
        return await send(URL.MAN_GET_GOLD_RATES, bodyContent);      
    }
    

    const pauseGoldRate = async (bodyContent) => {       
        return await send(URL.MAN_PAUSE_GOLD_RATE, bodyContent);      
    }

    const fetchHPImages = async (bodyContent) => {       
        return await send(URL.MAN_GET_HP_IMAGES, bodyContent);      
    }

    const addHPImages = async (bodyContent) => {       
        
        return await securedPrivateFilePost(URL.MAN_ADD_HP_IMAGE, bodyContent);    
    }
    
    const pauseHPImages = async (bodyContent) => {       
        return await send(URL.MAN_PAUSE_HP_IMAGE, bodyContent);      
    }

    const deleteHPImages = async (bodyContent) => {       
        return await send(URL.MAN_DELETE_HP_IMAGE, bodyContent);      
    }

    const send = async (sendUrl,bodyContent) => {
        var jsonBody= JSON.stringify(bodyContent); 
        console.log(`${compName}: Sending API request to pattern: ${sendUrl}`,jsonBody);
        const response = await securedPrivatePost(sendUrl, jsonBody);                
        return response;
    }

    return {             
        addGoldRate,             
        fetchGoldRateList,pauseGoldRate,
        fetchHPImages,addHPImages,pauseHPImages,deleteHPImages
    };

}
export default ManagerAPI;
