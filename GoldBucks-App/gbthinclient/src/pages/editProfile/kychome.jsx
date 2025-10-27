import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'

import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes.jsx';


import UserAPI from '@/appcomponents/components/api/userapi.jsx';
import KYCList from './kyclist.jsx';

import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Switch from '@mui/material/Switch';
import { styled } from '@mui/material/styles';

import EditIcon from '@mui/icons-material/Edit';
import AccountBoxOutlinedIcon from '@mui/icons-material/AccountBoxOutlined';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

import CardHeader from '@basecomponents/cardHeader';
import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay';
import FileUploadButton from '../../utils/elements/FileUploadButton.jsx';


const compName='KYCHome'
const KYCHome = () => {
   
    const userInfo = useSelector(state => state.userReducer.userSD)
    const acceptedFileFormat='.pdf,.jpg'

    const {uploadKYCfile,downloadKYCfile} = UserAPI();

	const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
 
	const displayToastMessage = (variant, message) => {
		if(variant == null){
			setVariant(null);
			setToastMessage('');
		}else{
			setVariant(variant);
			setToastMessage(message);
		}		
		setToggleMessage(!toggleMessage);
	};


  const [fetchStatus, setSetFetchStatus] = useState(false);
  const [reloadEvent, setReloadEvent] = useState(false);

  const [formData, setFormData] = useState({});


    const saveFormData = ( name, value) => {
        console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);

        const existingRecord = formData[USERDATA];
        const existingValue=existingRecord[name];
        if(existingValue!== value){            

            const updatedRecord = { ...existingRecord, [name]: value , modified:true}; 

            setFormData(prevFormData => ({
                ...prevFormData,
                [USERDATA]: updatedRecord
            }));
        }else{
            console.log(`${compName}: No change in Element update- FormData value:'${existingValue}' New Value:'${value}' `);
        }

    };


    const handleFieldChange = (e) => {
        const { name, value } = e.target;    
        saveFormData(name,value)        
    };

    const fetchData = async () => {
       
        if(userInfo?.email !=null){
            setSetFetchStatus(true);
            console.log(compName+": Success on fetch profile details. ");
        }else{
            setSetFetchStatus(false);
            //setErrorMessage("Unable to fetch profile details. ");
            displayToastMessage(ERROR_TOAST,"Unable to fetch KYC details.");
            console.error(compName+": Unable to fetch KYC details. ");
        }
    }

    
    useEffect(() => {
        console.log(compName+": Use effect[] initialising");
        fetchData();   

    }, []);

    useEffect(() => {
        console.log(compName+": Use effect[userInfo] initialising");
        fetchData();   

    }, [userInfo]);

    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadStatus, setUploadStatus] = useState('');

    const handleFileChange = (event) => {
        setSelectedFile(event.target.files[0]);
    };

    const handleUpload = async (fileCategory,selectedFile) => {
        //e.preventDefault();
        //clearMessage();

       // const fileCategory=e.target.value;
        if (!selectedFile) {
            alert('Please select a file to upload.');
            return;
        }

        const formData = new FormData();
        formData.append('email', userInfo.email);
        formData.append('file', selectedFile);
        formData.append('document_type', fileCategory);

        try {

            const responsedata = await uploadKYCfile( formData);

            if( responsedata.responseCode === SUCCESS_CODE){  
                //setSuccessMessage(responsedata.responseMessage);    
                displayToastMessage(SUCCESS_TOAST,responsedata.responseMessage);   
                setReloadEvent(!reloadEvent);
                console.log(compName+": File Upload request completed.");  
            }else{
                displayToastMessage(ERROR_TOAST,"Error uploading file. " + responsedata.responseMessage);                
            }
            
            
        } catch (error) {
            console.error('Error uploading file:', error);           
            displayToastMessage(ERROR_TOAST,'Error uploading file. Please try again.');      
        }
    };

    const downloadLink = async (e) => {
        e.preventDefault();
        clearMessage();

        const selectedFile=e.target.value;
        if (!selectedFile) {
            alert('Please select a file to upload.');
            return;
        }

        const formData = {
            email: userInfo?.email,                                                
            document_name: selectedFile 
            
          };

        try {

            const responsedata = await downloadKYCfile( formData);

            if( responsedata.responseCode === SUCCESS_CODE){  
                //setSuccessMessage(responsedata.responseMessage);       
                displayToastMessage(SUCCESS_TOAST,responsedata.responseMessage);   

            }else{                
                displayToastMessage(ERROR_TOAST,"Error downloading file. " + responsedata.responseMessage);     
            }
            
            
        } catch (error) {
            console.error('Error downloading file:', error);            
            displayToastMessage(ERROR_TOAST,"Error downloading file.  Please try again."); 
        }
    };



  const IDP_FP_TITLE=`Id proof - Front Page:`;
  const IDP_FP_SUBTITLE=`Id proof can be your passport, driving licence, national card.`;
  const IDP_BP_TITLE=`Id proof - Back Page:`;
  const IDP_BP_SUBTITLE=IDP_FP_SUBTITLE;

  return (
    
    <>
        {console.log(compName+': Rendering: ')}
		<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

        <Card type="section">
			<CardHeader title="Upload Documents" />
			<Stack spacing={3}>
				<SettingItem title={IDP_FP_TITLE} subtitle={IDP_FP_SUBTITLE} value={'IDPF'} handleUpload={handleUpload}/>

				<Divider />
                <SettingItem title={IDP_BP_TITLE} subtitle={IDP_BP_SUBTITLE} value={'IDPB'} handleUpload={handleUpload}/>
				
			</Stack>
		</Card>


        <KYCList reloadEvent={reloadEvent}/>
{/* 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                                        
                    <hr/>
                    

                    {fetchStatus && 
                            <>
                            <div className="border border-top-1 p-4 mb-3"> 
                                <div className="d-flex justify-content-between align-items-center">
                                    <h6 className="font-weight-bold mb-3">KYC Details</h6> 
                                </div> 
                                <hr/>
                                <form>
                                    
                                    <div className="form-row">
                                        <div className="col-md-4">                                            
                                                <label >Id proof - Front Page: </label> 
                                        </div>
                                        <div className="col-md-6">                           
                                                <input name='IDPFront'   
                                                className={`ml-auto mr-auto ml-md-0 mt-1 mr-1 btn primary-button aos-init aos-animate `}                                             
                                                        type="file" accept={acceptedFileFormat} 
                                                        onChange={handleFileChange} />                                            
                                        </div>
                                    
                                        <div className="col-md-2">
                                                <button className="btn btn-primary font-weight-semi-bold px-4"  
                                                        onClick={handleUpload} value={'IDPF'}>Upload</button>
                                            
                                        </div>
                                    </div>

                                    <hr/>
                                    <div className="form-row">
                                        <div className="col-md-4">                                            
                                                <label >Id proof - Back Page: </label> 
                                        </div>
                                        <div className="col-md-6">                           
                                                <input name='IDPBack'  
                                                className={`ml-auto mr-auto ml-md-0 mt-1 mr-1 btn primary-button aos-init aos-animate `}                                             
                                                        type="file" accept={acceptedFileFormat} 
                                                        onChange={handleFileChange} />                                            
                                        </div>
                                    
                                        <div className="col-md-2">
                                                <button className="btn btn-primary font-weight-semi-bold px-4"  
                                                        onClick={handleUpload} value={'IDPB'}>Upload</button>
                                            
                                        </div>
                                    </div>

                                 <hr/>



                                </form>

                                
                                
                            </div>
                            


                            </>

                    }

                </div>
                <div className="col-lg-4">

                </div>
            </div>

            <KYCList/>
        </div> */}

    </>
  );
};

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
  });


const acceptedFileFormat='.pdf,.jpg';
function SettingItem({ title, subtitle, value ,handleUpload}) {

   
	return (
		<Stack direction="row" justifyContent="space-between">
			<div>
				<Typography variant="h6" gutterBottom>
					{title}
				</Typography>
				<Typography variant="body2" color="textSecondary">
					{subtitle}
				</Typography>
			</div>
			
            <FileUploadButton  UploadFile={handleUpload} ButtonName={value} acceptedFileFormat={acceptedFileFormat}/>
 
		</Stack>
	);
}

export default KYCHome;
