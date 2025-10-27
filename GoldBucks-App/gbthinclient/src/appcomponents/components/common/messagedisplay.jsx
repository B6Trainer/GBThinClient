import React from 'react';
import {  CheckCircleFill, ExclamationOctagonFill } from 'react-bootstrap-icons'

const MessageDisplay = (props) => {

    const errorMessage=props.errorMessage;
    const successMessage=props.successMessage;
 
  
  return (
    <>

    {
      errorMessage &&
        <p className={errorMessage ? "errmsg" : "offscreen"} aria-live="assertive">
        <span className='mr-3'><ExclamationOctagonFill color='Red'/> </span>
        <span dangerouslySetInnerHTML={{ __html: errorMessage }}/> 
           </p>

    }

    {


      successMessage &&
        <p className={successMessage ? "successmsg" : "offscreen"} aria-live="assertive">
        <span className='mr-3'><CheckCircleFill color='Green'/> </span>
        <span dangerouslySetInnerHTML={{ __html: successMessage }} style={{ color: 'rgb(22, 73, 66)' }}/> 
        </p>

      

    }





    </>
  );
};

export default MessageDisplay;
