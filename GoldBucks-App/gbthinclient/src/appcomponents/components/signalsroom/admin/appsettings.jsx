import React, {useRef, useState, useEffect} from 'react';

import AdminAPI from '../../api/adminapi.jsx';
import {SUCCESS_CODE} from '../../utils/errorcodes.jsx'
import MessageDisplay from '../../common/messagedisplay.jsx';
import {useSelector} from 'react-redux'
import GeneralStatusDropDown from '../../utils/generalstatusdropdown.jsx';
import ListFooter from './listfooter.jsx';



const compName='AppSettings';
const AppSettings = () => {

    const userInfo = useSelector(state => state.userReducer.userSD)

    const {updateAppSettingsDetails,fetchAppSettingsDetails} = AdminAPI();

    //List configs
    const emptyRecord ={"env":"","key":"","value":"","updated_by":"","createdDate":"","status":"A", 'new':true};
    const addNewRecordCaption='Click to add New App Settings';
    const endOfListCaption='End of Application setting list';
    const listName='app_settings_list';


  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');  
  const clearMessage = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

  const [displayStatus, setDisplayStatus] = useState(false);
 
  
  const [formData, setFormData] = useState({  });

    const saveFormData = ( id, name, value) => {
        console.log(`${compName}: Saving Formdata -- Id:'${id}' Name:'${name}' Value:'${value}' `);

        const existingRecord = formData[listName][id];
        const existingValue=existingRecord[name];
        if(existingValue!== value){            
            const updatedRecord = { ...existingRecord, [name]: value , modified:true};
            const updatedList = [...formData[listName]];
            updatedList[id] = updatedRecord;
    
            setFormData(prevFormData => ({
                ...prevFormData,
                [listName]: updatedList
            }));
        }else{
            console.log(`${compName}: No change in Element update- FormData value:'${existingValue}' New Value:'${value}' `);
        }


    };

    const addNewItem = async () => {

        var id=formData[listName].length;
        const updatedList = [...formData[listName]];
        updatedList[id] = emptyRecord;

        setFormData(prevFormData => ({
            ...prevFormData,
            [listName]: updatedList
        }));
    }

    const onListElementChange = (event) => {
        var {value, id , name}= event.target;

        saveFormData( id,name,value); 
    };

    const onListDDElementChange = (target) => {
        var {id,name,value,code}= target;
        saveFormData( id,name,value); 
    };



    const updateData = async (e) => {
      
        e.preventDefault();

        try {

            clearMessage();            

            if(!userInfo?.email){
                setErrorMessage("User should be logged in to perform this action!!");
                return;
            }


            const requestBody = {
                                 email:userInfo?.email ,
                                 [listName]: formData[listName]
                                 };

           const responsedata = await updateAppSettingsDetails(requestBody);            

            if( responsedata?.responseCode === SUCCESS_CODE){
                
                setFormData(prevFormData => ({
                    ...prevFormData,
                    [listName]: responsedata.respObject[listName]
                }));
                setSuccessMessage(responsedata.responseMessage);

            }else{
                setErrorMessage("Update failed. " + responsedata.responseMessage);
            }
            

        } catch (error) {
            setErrorMessage("Unexpected error - Application setting detail update failed. ");
            console.error(`${compName}: Error while Application setting detail update:`, error);

        }
    };

    const fetchData = async () => {

        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email  
            }
        
            const responsedata = await fetchAppSettingsDetails(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
                setFormData(prevFormData => ({
                    ...prevFormData,
                    [listName]: responsedata.respObject[listName]
                }));
                
                setDisplayStatus(true);
                console.log(`${compName}: Success on fetch Application details. `);
            }
            else{
            console.error(`${compName}: Unable to fetch Application details. ` + responsedata.responseMessage);
            }

        }else{
            setDisplayStatus(false);
            setErrorMessage("Unable to fetch Application details. ");
            console.error(`${compName}: Unable to fetch Application details. `);
        }       

    }
    
    const reload = async () => {
        clearMessage(); 
        fetchData();         
    };

    useEffect(() => {
        console.log(`${compName}: UseEffect[] initialising ...`);
        fetchData();   

    }, []);

  
  return (
    <>
    {/* <!-- App Setting Start --> */}
    {console.log(`${compName}: Rendering `,formData)}

    <MessageDisplay errorMessage={errorMessage} successMessage={successMessage}/>

    {displayStatus && 
            <>
            
            <div className="table-responsive">

            <table className="table table-striped table-hover table-borderless table-sm ">

                            <thead className="table-dark">
                            <tr>          
                                <th scope="col">Env</th>
                                <th scope="col">Key</th>                                           
                                <th scope="col">Value</th>
                                <th scope="col">Status</th>
                                <th scope="col">Updated Date</th>
                                <th scope="col">Updated By</th>
                            </tr>
                            </thead>

                            <tbody className="table-group-divider">

                            {formData[listName].map((listItem,index) => (
                                    <tr  key={index}>
                                    
                                    <td>{listItem.env}</td>
                                    <td>{listItem.key}</td>
 
                                    <td>      
                                    <input id={index} name={'value'} className="form-control form-control-sm" type="text"                  
                                            onBlurCapture={onListElementChange} defaultValue={listItem.value} />
                                    </td>                                                   
                                    <td>                                                        
                                    <GeneralStatusDropDown id={index}
                                            ddName={'status'}
                                            selectedValue={listItem.status}
                                            onChange={onListDDElementChange}
                                            isEditable={true} />
                                    </td>
                                    
                                    {/* <td>{listItem.status}</td> */}
                                    <td>{listItem.updatedDate}</td>
                                    <td>{listItem.updated_by}</td>
                                    </tr>
                                ))
                            }
                            
                            </tbody>
                    </table>
                    <ListFooter
                            //addNewItem={addNewItem}
                            reload={reload}
                            //addNewRecordCaption={addNewRecordCaption}
                            updateData={updateData}
                   />


                </div>

            </>

    }


    </>
  );
};

export default AppSettings;
