import React,{ useState,useEffect } from 'react';
import { format } from 'date-fns';



const compName='DateUtil';
const DateUtil = () => {
  
  useEffect(() => {      
          console.log(compName+": Use effect[] initialising");
  }, []);

  const formatDateDDMMMYY = (dateString) => {

    if(dateString){
      // Parse the date string to a Date object
      const date = new Date(dateString);
        
      // Format the date as DD-MMM-YY
      return format(date, 'dd-MMM-yy'); // Example: 28-Dec-24
    }else{
      return dateString;
    }
    
  };



  return {
    formatDateDDMMMYY
  };

}
export default DateUtil;
