import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

console.log(`Executing server-dev.js `);

// Get __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const _configFileName = "/env-config.js";
const _indexHTMLFileName = "index.html";

const app = express();
const port = process.env.EXPOSE_PORT || 3355;
const ENV = process.env.VITE_APP_ENV || 'DEV';


const CONFIG = {
  
  DEV: {
    HOST_URL: 'http://localhost:8120',
    WEB3_HOST_URL: 'http://localhost:8100',    
    TC_HOST: 'http://localhost:3040',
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

const envVariables={
  VITE_APP_ENV: ENV ,    
  VITE_API_HOST: HOST_URL ,
  VITE_WEB3_API_HOST: WEB3_HOST_URL ,
  VITE_TC_HOST: TC_HOST   
}



// Endpoint to get environment variables
app.get(_configFileName, (req, res) => {
  console.log(`DEV: Executing request for :  ${_configFileName}`);
  res.setHeader('Content-Type', 'application/javascript');
  res.send(`window.env = ${JSON.stringify(envVariables)}`);
  
});

// Serve static files from the dist directory
app.use(express.static(path.join(__dirname, 'dist')));


// Serve the index.html file
app.get('*', (req, res) => {
  const indexHtml = path.join(__dirname, 'dist', _indexHTMLFileName);
  fs.readFile(indexHtml, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading index.html');
      return;
    }
    res.send(data);
  });
});

app.listen(port, () => {
  console.log(`Config File:  ${__dirname}`);
  console.log(`Config File name:  ${__filename}`);
  console.log(`Server is running on port ${port}`);
  console.log(`Server is running on env ${ENV}`);  
  console.log(`Env Variables : `,envVariables);
});
