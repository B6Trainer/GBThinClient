import React, {useRef, useState, useEffect} from 'react';

import { Modal , Button } from  'react-bootstrap';
import { ArrowClockwise, Upload, PlusSquareFill} from 'react-bootstrap-icons'

const compName='ListFooter';
const ListFooter = (props) => {

    const addNewFunction =props.addNewItem;
    const reload =props.reload;
    const updateData =props.updateData;

    const addNewItem1 = async () => {
        
        var id=formData[listName].length;

        const updatedList = [...formData[listName]];
        updatedList[id] = emptyRecord;

        setFormData(prevFormData => ({
            ...prevFormData,
            [listName]: updatedList
        }));
    }



  
  return (
    <>

            <div className="form-row">

                <div className="col-md-3">
                    {reload && 
                      <>                            
                        <div className="form-group">
                            <label  onClick={() => props.reload()}>
                                <ArrowClockwise onClick={() => props.reload()}/> 
                                Reload
                            </label>
                        </div>
                      </>
                    }

                </div>

                <div className="col-md-4">
                    {updateData && 
                      <>                            
                        <div className="form-group">
                            <Button variant="secondary" onClick={props.updateData}>
                            Update <Upload/>
                            </Button>
                        </div>
                      </>
                    }

                </div>

                <div className="col-md-5">
                    {addNewFunction && 
                      <>                            
                        <div className="form-group">
                        
                        <label  onClick={() => props.addNewItem()}>
                        <PlusSquareFill onClick={() => props.addNewItem()}/>
                        {props.addNewRecordCaption} 
                        </label>   
                    </div>
                      </>
                    }

                </div>
            </div>

    </>
  );
};

export default ListFooter;
