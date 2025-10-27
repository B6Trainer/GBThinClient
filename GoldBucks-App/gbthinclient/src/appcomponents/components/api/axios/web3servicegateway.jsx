import Web3Webservice from './web3webservice';

const compName='Web3ServiceGateway';
const Web3ServiceGateway = () => {

    const {securedPrivatePost, securedApiPost} = Web3Webservice();

 
    const sendPrivatePost = async (sendUrl,bodyContent) => {
        var jsonBody= JSON.stringify(bodyContent); 
        console.log(`${compName}:sendPrivatePost, Sending API request to pattern: ${sendUrl}`,jsonBody);
        const response = await securedPrivatePost(sendUrl, jsonBody);     
            if(response.responseCode == '702'){
                console.log(`${compName}: Expired token response received received:`);
            }           
        return response;
    }

    const sendPrivateApiPost = async (sendUrl,bodyContent,apiToken) => {
        var jsonBody= JSON.stringify(bodyContent); 
        console.log(`${compName}:sendPrivateApiPost, Sending API request to pattern: ${sendUrl}`,jsonBody);
        const response = await securedApiPost(sendUrl, jsonBody,apiToken);             
        return response;
    }

    return {
        sendPrivatePost,sendPrivateApiPost
    }

}
export default Web3ServiceGateway;
