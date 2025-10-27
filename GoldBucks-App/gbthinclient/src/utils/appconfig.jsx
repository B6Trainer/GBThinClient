

// Get ENV from window.env (fallback to DEV)
export const ENV = window.env?.VITE_APP_ENV || 'DEV';

const CONFIG = {
  DEV: {
    HOST_URL: window.env?.VITE_API_HOST || 'http://localhost:8120',
    WEB3_HOST_URL: window.env?.VITE_WEB3_API_HOST || 'http://localhost:8100',    
    TC_HOST: window.env?.VITE_TC_HOST || 'http://localhost:3040',
  },
  UAT: {
    HOST_URL: 'https://test.mygoldbucks.com',
    WEB3_HOST_URL: 'https://testapi.infinitometaai.com',    
    TC_HOST: 'https://test.mygoldbucks.com',
  },
  PRD: {
    HOST_URL: 'https://mygoldbucks.com',
    WEB3_HOST_URL: 'https://api.infinitometaai.com',    
    TC_HOST: 'https://mygoldbucks.com',
  },
};

// Pick config based on ENV (default to DEV if not found)
const { HOST_URL, WEB3_HOST_URL, TC_HOST } = CONFIG[ENV] || CONFIG.DEV;

// Final exports
export { HOST_URL, WEB3_HOST_URL, TC_HOST };
export const WS_URL = `${HOST_URL}/ws`;



console.log('Website is starting in env: ', ENV);
console.log("AppConfig: API HOST_URL: "+HOST_URL);
console.log("AppConfig: WEB3 API HOST_URL: "+WEB3_HOST_URL);
console.log("AppConfig: WS_URL: "+WS_URL);


export const setApplicationEnvironment = (appSettingsList) => {

  if(!appSettingsList){
    return;
  }

  var LOG_LEVEL='';
  const clientLogLevel = appSettingsList.find(item => item.key === "CLIENT_LOG_LEVEL");
  if (clientLogLevel) {
    console.log("CLIENT_LOG_LEVEL value:", clientLogLevel.value);
    LOG_LEVEL=clientLogLevel.value
  } else {
    console.warn("CLIENT_LOG_LEVEL not found in app_settings_list");
    return;
  }

 
  console.log("Application is starting with LOG_LEVEL: "+LOG_LEVEL);
  
  if (LOG_LEVEL === 'DEBUG') {   
   
    //Enabled all log levels

  }

  if (LOG_LEVEL === 'INFO') {   
   
    console.log = () => {};
        
  }

  if (LOG_LEVEL === 'WARN') {
    
    console.info = () => {};
    console.log = () => {};

  }

  if (LOG_LEVEL === 'ERROR') {
    
    console.info = () => {};
    console.log = () => {};
    console.warn = () => {};    
  }

  //Disable all level
  if (LOG_LEVEL === 'NONE') {
      
    console.info = () => {};
    console.log = () => {};
    console.warn = () => {};
    console.error = () => {};

  }

};
