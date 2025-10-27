import React, {useRef, useState, useEffect} from 'react';

import AdminAPI from '../../api/adminapi.jsx';
import {SUCCESS_CODE} from '../../utils/errorcodes.jsx'
import MessageDisplay from '../../common/messagedisplay.jsx';
import {useSelector} from 'react-redux'
import GeneralStatusDropDown from '../../utils/generalstatusdropdown.jsx';
import { ArrowClockwise, Upload, ThreeDots} from 'react-bootstrap-icons'
import ListFooter from './listfooter.jsx';

const compName='SocialMediaSetting';
const SocialMediaSetting = () => {

    const userInfo = useSelector(state => state.userReducer.userSD)    
    const {updateSocialMediaDetails,fetchSocialMediaDetails} = AdminAPI();

    //List configs
    const emptyRecord ={"media_name":"","link":"","updated_by":"","createdDate":"","status":"A", 'new':true};
    const addNewRecordCaption=' Add New Social Media';
    const endOfListCaption='End of Social media list';
    const listName='social_media_list';

    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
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

    const removeItem = async (itemId) => {
        
        var modifyList=formData[listName];
        modifyList.splice(itemId,1);

        setFormData(prevFormData => ({
            ...prevFormData,
            [listName]: modifyList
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

    const clearMessage = () => {
        setErrorMessage('');
        setSuccessMessage('');
    };
  
    const updateData = async (e) => {
      
        e.preventDefault();

        try {

            clearMessage();            

            if(!userInfo?.email){
                setErrorMessage("User should be logged in to perform this action!!");
                return;
            }


            const socialMediaDetails = {
                                            email:userInfo?.email ,
                                            [listName]: formData[listName]
                                        };


   

           const responsedata = await updateSocialMediaDetails(socialMediaDetails);            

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
            setErrorMessage("Unexpected error - Social media detail update failed. ");
            console.error(`${compName}: Error while Social media detail update:`, error);

        }
    };

    const fetchData = async () => {

        if(userInfo?.email !=null){

            var requestBody ={ 
                email:userInfo?.email 
            }
        
            const responsedata = await fetchSocialMediaDetails(requestBody);
            if( responsedata.responseCode === SUCCESS_CODE){
                setFormData(prevFormData => ({
                    ...prevFormData,
                    [listName]: responsedata.respObject[listName]
                }));
                
                setDisplayStatus(true);
                console.log(`${compName}: Success on fetch social media details. `);
            }
            else{
            console.error(`${compName}: Unable to fetch social media details. ` + responsedata.responseMessage);
            }

        }else{
            setDisplayStatus(false);
            setErrorMessage("Unable to fetch profile details. ");
            console.error(`${compName}: Unable to fetch social media details. `);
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
    {/* <!-- Social Media Setting Start --> */}
    {console.log(`${compName}: Rendering Social media `,formData)}
    <MessageDisplay errorMessage={errorMessage} successMessage={successMessage}/>

    {displayStatus && 
            <>                            
            <div className="table-responsive">    

                <table className="table table-striped table-hover table-borderless table-sm ">

                        <thead className="table-dark">
                        <tr>          
                            <th scope="col">Media Name</th>
                            <th scope="col">Link</th>                                           
                            <th scope="col">Status</th>
                            <th scope="col">Updated Date</th>
                            <th scope="col">Updated By</th>
                            <th scope="col">Action</th>
                        </tr>
                        </thead>

                        <tbody className="table-group-divider">

                        {formData[listName].map((listItem,index) => (
                                <tr  key={listItem.media_name}>
                                <td>
                                <input id={index} name={'media_name'} className="form-control form-control-sm" type="text"                  
                                        onBlurCapture={onListElementChange} defaultValue={listItem.media_name} />
                                </td>
                                <td>
                                <input id={index} name={'link'} className="form-control form-control-sm" type="text"                  
                                        onBlurCapture={onListElementChange} defaultValue={listItem.link} />
                                </td>                                                         
                                
                                <td>                                                        
                                    <GeneralStatusDropDown id={index}
                                            ddName={'status'}
                                            selectedValue={listItem.status}
                                            onChange={onListDDElementChange}
                                            isEditable={true} />
                                </td>
                                <td>{listItem.createdDate}</td>
                                <td>{listItem.updated_by}</td>

                                {

                                (listItem?.new )?
                                <td>
                                    <button className='badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2' 
                                    onClick={() => removeItem(index)}><ThreeDots/></button>    
                                </td> 
                                :         
                                <td>                                                        
                                </td> 

                                } 

                                </tr>
                            ))
                        }
                        
                        </tbody>
                        
                </table>

                <ListFooter
                            addNewItem={addNewItem}
                            reload={reload}
                            addNewRecordCaption={addNewRecordCaption}
                            updateData={updateData}
                />
                


            </div>

            </>

     }
 
    {/* <!--  End --> */}



    </>
  );
};

export default SocialMediaSetting;
