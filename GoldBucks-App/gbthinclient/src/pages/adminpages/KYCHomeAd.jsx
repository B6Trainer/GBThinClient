import { useState } from 'react';
import { useSelector } from 'react-redux';

import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes.jsx';


import UserAPI from '@/appcomponents/components/api/userapi.jsx';
import KYCList from './KYCListAd.jsx';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';


import PageHeaderSection from '@/appcomponents/components/pages/pageheadersection.jsx';
import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants.jsx';
import FileUploadButton from '@/utils/elements/FileUploadButton.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay';
import CardHeader from '@basecomponents/cardHeader';


const compName='KYCHome'
const KYCHome = () => {
   
    const userInfo = useSelector(state => state.userReducer.userSD)    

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
  
  const pageName='User KYC List';

  return (
    
    <>
        {console.log(compName+': Rendering: ')}
		<ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
        <PageHeaderSection PageName={pageName}/>

        <Card type="section">
			<CardHeader title="Uploaded Documents" />
			{/* <Stack spacing={3}>
				<SettingItem title={IDP_FP_TITLE} subtitle={IDP_FP_SUBTITLE} value={'IDPF'} handleUpload={handleUpload}/>

				<Divider />
                <SettingItem title={IDP_BP_TITLE} subtitle={IDP_BP_SUBTITLE} value={'IDPB'} handleUpload={handleUpload}/>
				
			</Stack> */}
		</Card>


        <KYCList reloadEvent={reloadEvent} displayToastMessage={displayToastMessage}/>


    </>
  );
};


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
