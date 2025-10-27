
import {AxiosFactory,CORE_AXIOS} from "./axiosfactory.jsx";
import { REFRESH_TOKEN_URL} from '../../api/URL.jsx';

const compName='useCoreRefreshToken';
const useCoreRefreshToken = () => {

    const {getAxios} = AxiosFactory();
    const axios = getAxios(CORE_AXIOS);

    const refresh = async () => {

        var refreshToken= localStorage.getItem('refreshToken');
        console.log(compName+': Requesting with Refresh Token to Core: ',refreshToken);    
        
        if(refreshToken){
            refreshToken='Bearer '+refreshToken;
        }
        
        const response = await axios.get(REFRESH_TOKEN_URL, {
                                                                withCredentials: true,
                                                                headers: {'Authorization': refreshToken}
                                                            });
                                                            
        
        console.log(compName+': New access token received from core: '+response.data.access_token, response);    

        return response.data.access_token;
    }
    return refresh;
};

export default useCoreRefreshToken;
