import React, {useRef, useState, useEffect} from 'react';
import {useSelector} from 'react-redux'
import UserAPI from '@/appcomponents/components/api/userapi.jsx';


import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes.jsx';
import { ERROR_TOAST, SUCCESS_TOAST ,INFO_TOAST , WARNING_TOAST} from '@/appcomponents/components/utils/constants.jsx';
import ToastDisplay from '@appcomponents/common/toastdisplay';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Alert } from '@mui/material';


const compName='BankAccountModal';
const BankAccountModal = (props) => {

  const {updBankAccount} = UserAPI();
  const userInfo = useSelector(state => state.userReducer.userSD)
  const selBankAccount=props.bankAccount;
  const pageName='Update Bank Details'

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


  const clearMessage = () => {
    displayToastMessage(null,null);
  };


  const [formData, setFormData] = useState({ ...selBankAccount });
  const saveFormData = ( name, value) => {
    console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;    
    saveFormData(name,value)        
  };


    
  useEffect(() => {    
    console.log(compName+"Use effect[] initialising");      
  }, []);

  const Validate = () => {
    
    clearMessage();    

    if(!formData.account_name || formData?.account_name == null || formData.account_name == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Account name");
      return false;
    }

    if(!formData.account_holder_name || formData?.account_holder_name == null || formData.account_holder_name == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Account holder name");
      return false;
    }

    if(!formData.account_number || formData?.account_number == null || formData.account_number == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Account number");
      return false;
    }

    if(!formData.bank_name || formData?.bank_name == null || formData.bank_name == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Bank Name");
      return false;
    }

    if(!formData.branch_name || formData?.branch_name == null || formData.branch_name == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Branch Name");
      return false;
    }

    if(!formData.bank_code || formData?.bank_code == null || formData.bank_code == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Bank Code");
      return false;
    }

    if(!formData.bank_city || formData?.bank_city == null || formData.bank_city == ''){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Bank City");
      return false;
    }

    return true;


  };
 
  const SaveDetails = async (e) => {
      
    e.preventDefault();

    var validationCheck=Validate();

    if(!validationCheck){
      return
    }
    try {

        

      
        var requestBody ={ 
                            email:userInfo?.email,
                            user_email:userInfo?.email,         
                            bank_account: formData      
                          }
  
        const responsedata = await updBankAccount(requestBody); 


        if( responsedata.responseCode === SUCCESS_CODE){
            //setSuccessMessage(responsedata.responseMessage);
            displayToastMessage(SUCCESS_TOAST,responsedata.responseMessage);
        }else{
          displayToastMessage(ERROR_TOAST,"Bank account detail update failed. " + responsedata.responseMessage);
            //setErrorMessage("Bank account detail update failed. " + responsedata.responseMessage);
        }
        

    } catch (error) {
        //setErrorMessage("Unexpected error - Bank account detail update failed. ");
        displayToastMessage(ERROR_TOAST,"Unexpected error - Bank account detail update failed. ");
        console.error(compName+': Error while Bank account detail update:', error);

    }
  };



  return (
    <>
        {console.log(compName+': Rendering : ',selBankAccount)}
        
        {
          (variant && variant!=null) &&
          
          <Alert variant='filled' severity={variant}>		
          {/* ["error","info","success","warning"]*/}
              {toastMessage}
          </Alert> 


        }
 

        <Card type="section">
          <Stack spacing={2}>
            <TextField label="Account Name " variant="outlined"  name='account_name' size='small'                      
                  onChange={handleFieldChange} defaultValue={formData.account_name}  autoComplete="off"/>
            <TextField label="Account Holder Name (As per bank records)" variant="outlined" fullWidth  name='account_holder_name'                     
                   size='small' onChange={handleFieldChange} defaultValue={formData.account_holder_name}  autoComplete="off"/>
            <TextField label="Account Number " variant="outlined" fullWidth  name='account_number'                     
                  size='small'  onChange={handleFieldChange} defaultValue={formData.account_number}  autoComplete="off"/>
            <TextField label="Bank Name" variant="outlined" fullWidth  name='bank_name'                     
                   size='small' onChange={handleFieldChange} defaultValue={formData.bank_name}  autoComplete="off"/>
            <TextField label="Branch Name" variant="outlined" fullWidth  name='branch_name'                     
                   size='small' onChange={handleFieldChange} defaultValue={formData.branch_name}  autoComplete="off"/>
            <TextField label="Swift/IFSC Code" variant="outlined" fullWidth  name='bank_code'                     
                   size='small' onChange={handleFieldChange} defaultValue={formData.bank_code}  autoComplete="off"/>
            <TextField label="Bank Address" variant="outlined" fullWidth  name='bank_address'                     
                   size='small' onChange={handleFieldChange} defaultValue={(formData?.bank_address !==null) ?formData?.bank_address :''}  autoComplete="off"/>
            <TextField label="City" variant="outlined" fullWidth  name='bank_city'                     
                   size='small' onChange={handleFieldChange} defaultValue={formData.bank_city}  autoComplete="off"/>

            <Button variant="contained" size="small" disableElevation  onClick={SaveDetails}>
                  Save
            </Button>
          </Stack>

        </Card>

        {/* <div className="container-fluid pt-3 mb-3">

                                    <div className="form-row">
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label >Account Name <span> -(For your Reference)</span> </label>
                                                <input name='account_name' type="text" className="form-control p-4" placeholder="Enter any name" 
                                                onChange={handleFieldChange} value={formData.account_name} required="required"/>
                                            </div>
                                        </div>
                                        
                                    </div>

                                    <div className="form-row">
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <label >Account Holder Name <span> -(As per bank records)</span> </label>
                                                <input name='account_holder_name' type="text" className="form-control p-4" placeholder="Enter account holder name" 
                                                onChange={handleFieldChange} value={formData.account_holder_name} required="required"/>
                                            </div>
                                        </div>                                        
                                    </div>

                                    <div className="form-row">
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label >Account Number </label>
                                                <input name='account_number' type="text" className="form-control p-4" placeholder="Enter account number" 
                                                onChange={handleFieldChange} value={formData.account_number} required="required"/>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                            <label>
                                                Bank Name                                                 
                                                </label>
                                                <input name='bank_name' type="text" className="form-control p-4" placeholder="Enter the bank name" 
                                                onChange={handleFieldChange} value={formData.bank_name} required="required"/>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="form-row">
                                        <div className="col-md-6">
                                            <div className="form-group">

                                            <label >Branch Name</label>
                                                <input name='branch_name' type="text" className="form-control p-4" placeholder="Enter branch name" 
                                                    onChange={handleFieldChange} value={formData.branch_name}  required="required"/>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">

                                            <label>Swift/IFSC Code</label>
                                                <input name='bank_code' type="text" className="form-control p-4" placeholder="Enter bank IFSC/Swift Code" 
                                                    onChange={handleFieldChange} value={formData.bank_code}  required="required"/>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="form-row">
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label>Branch Address</label>
                                                <input name='bank_address' type="text" className="form-control p-4" placeholder="Enter bank address" 
                                                onChange={handleFieldChange} value={formData.bank_address} required="required"/>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label >City</label>
                                                <input name='bank_city' type="text" className="form-control p-4" placeholder="Enter bank city" 
                                                onChange={handleFieldChange} value={formData.bank_city} required="required"/>

                                            </div>
                                        </div>
                                    </div>



                  { 

                  <div>
                  <button className="btn btn-primary font-weight-semi-bold px-4" style={{height: '40px'}}
                      onClick={SaveDetails} type="submit">Save</button>
                  </div>
  
                  }



         </div> */}
          
        
    </>
  );
}

export default BankAccountModal;
