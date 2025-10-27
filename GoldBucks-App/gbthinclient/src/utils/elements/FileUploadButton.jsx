import React, { useState } from 'react';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import Typography from '@mui/material/Typography';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';




const VisuallyHiddenInput = ({ onChange ,acceptedFileFormat }) => (
  <input type="file"
    style={{
      position: 'absolute',
      width: '1px',
      height: '1px',
      padding: '0',
      margin: '-1px',
      overflow: 'hidden',
      clip: 'rect(0, 0, 0, 0)',
      border: '0',
    }}
    onChange={onChange}
    accept={acceptedFileFormat} 
  />
);

const FileUploadButton = (props) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState('');

  const uploadFile= props.UploadFile;
  const buttonName= props.ButtonName;
  const acceptedFileFormat=props.acceptedFileFormat;

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setFileName(file.name);
    }
  };

  const handleUpload = async (e) => {
    if (!selectedFile) {
      console.error('No file selected');
      return;
    }

    const fileCategory=e.target.value;
    try {
      
        uploadFile(fileCategory,selectedFile);
      
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };



  return (
    <div>
      <Button component="label" role={undefined} variant="text"
        tabIndex={-1}         
      >
        Select file
        <VisuallyHiddenInput onChange={handleFileChange} acceptedFileFormat={acceptedFileFormat} />
      </Button>
      <Typography variant="caption" display="block">
                    Image size Limit should be 125kb Max.
              <ErrorOutlineIcon fontSize="small" />
      </Typography>

      {fileName && (
        <div>
          <p>File selected: {fileName}</p>
          <Button
            variant="contained"
            color="primary"
            onClick={(e)=>handleUpload(event)}
            startIcon={<CloudUploadIcon />}
            value={buttonName} >
            Upload
          </Button>
        </div>
      )}
    </div>
  );
};

export default FileUploadButton;
