import useAxiosPrivate from './useaxiosprivate.jsx';

const compName='UserDataService';
const UserDataService = () => {
    
    const axiosPrivate = useAxiosPrivate();

    const getUserInfo = async (mappingPattern) => {
        var responseData ={
                responseCode:"99",
                responseMessage:"Unauthenticated UserDataService request! Please login"
        };
        
        if(mappingPattern ==null || mappingPattern == ''){
            responseData.responseMessage="App Error! Mapping url is empty!";
            return responseData;
        }

        var authToken= localStorage.getItem('accessToken');
        var refreshToken= localStorage.getItem('refreshToken');
        if(authToken && authToken!== '' && authToken!=="undefined"){
            authToken='Bearer '+authToken;
        }else{
            responseData.responseMessage="Unauthenticated UserDataService request! token is empty!";
            return responseData;
        }

        //console.log(compName+': UserDataService sending request to pattern: '+mappingPattern);
        //console.log(compName+': authToken      :'+authToken);
        //console.log(compName+': refreshToken   :'+refreshToken);
        try {

            const response = await axiosPrivate.get(mappingPattern,
                {
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': authToken
                    }                                                    
                }
            );

            // Check if the response was successful
            if (response) {
                responseData = response.data;  
                console.log(compName+': Response received ',JSON.stringify(responseData));                
            } else{
                console.error(compName+':  Response received is invalid ',JSON.stringify(response));
                //console.log(JSON.stringify(response))
            }
        
        
        } catch (err) {
            if (!err?.response) {
            //console.log('UserDataService : No Server Response');
            responseData.responseCode='50';
            responseData.responseMessage='UserDataService: No Server Response'
            } else if (err.response?.status === 403) {
            //console.log('UserDataService: Forbidden Access');
            responseData.responseCode=err.response?.status;
            responseData.responseMessage='UserDataService: Forbidden Access'
            } else {
            responseData.responseCode=err.response?.status;
            responseData.responseMessage='UserDataService: Error'
            //console.log('UserDataService: Error')
            }
            
        }
        
    
        console.log('UserDataService Response ('+responseData.responseCode
                                            +') - : '+responseData.responseMessage)     

        return responseData;
    }

    return {getUserInfo};
};


export default UserDataService;
