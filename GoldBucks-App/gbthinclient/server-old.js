import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

// Get __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const _configFileName = "/env-config-prd.js";

const app = express();
const port = process.env.EXPOSE_PORT || 3355;
const env = process.env.VITE_APP_ENV || 'NO DATA';
const apiHost = process.env.VITE_API_HOST || 'API HOST NO DATA';

const envVariables={
  VITE_APP_ENV: process.env.VITE_APP_ENV ,    
  VITE_API_HOST: process.env.VITE_API_HOST ,
  VITE_WEB3_API_HOST: process.env.VITE_WEB3_API_HOST ,
  VITE_TC_HOST: process.env.VITE_TC_HOST ,
  VITE_IM_WEB_HOST: process.env.VITE_IM_WEB_HOST,
}


// Serve static files from the dist directory
app.use(express.static(path.join(__dirname, 'dist')));

// Endpoint to get environment variables
app.get(_configFileName, (req, res) => {
  res.setHeader('Content-Type', 'application/javascript');
  res.send(`window.env = ${JSON.stringify(envVariables)}`);
});

// Serve the index.html file
app.get('*', (req, res) => {
  const indexHtml = path.join(__dirname, 'dist', 'index.html');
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
  console.log(`Server is running on env ${env}`);
  console.log(`API Server : ${apiHost}`);
  console.log(`Env Variables : `,envVariables);
});
