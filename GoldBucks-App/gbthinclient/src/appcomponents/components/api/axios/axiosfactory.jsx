import axios from 'axios';
import { HOST_URL,WEB3_HOST_URL } from '@/utils/appconfig';

const CORE_APP_URL_VERSION = '/tc/v1/';
const CORE_REST_URL = HOST_URL+CORE_APP_URL_VERSION;

const WEB3_APP_URL_VERSION = '/int/v1/';
const WEB3_REST_URL = WEB3_HOST_URL+WEB3_APP_URL_VERSION;

export const WEB3_AXIOS='WEB3_AXIOS';
export const CORE_AXIOS='CORE_AXIOS';

function createAxios(url){
    return axios.create({
        baseURL: url
    });    
}

function createAxiosPrivate (url){
    return axios.create({
        baseURL: url,
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
    });    
}


const compName='AxiosFactory';
export const AxiosFactory = () => {

    const getAxios = (compURL) => {
        
        let axiosObj= null;
        if(WEB3_AXIOS === compURL){
            axiosObj= createAxios(WEB3_REST_URL)
        }else if(CORE_AXIOS === compURL){
            axiosObj= createAxios(CORE_REST_URL)
        }
      
        return axiosObj;
    };

    const getAxiosPrivate = (compURL) => {

        let axiosObj= null;
        if(WEB3_AXIOS === compURL){
            axiosObj= createAxiosPrivate(WEB3_REST_URL)
        }else if(CORE_AXIOS === compURL){
            axiosObj= createAxiosPrivate(CORE_REST_URL)
        }
      
        return axiosObj;
    };

    return {
        getAxios,
        getAxiosPrivate
    };

}
