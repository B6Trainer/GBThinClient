import React, { useEffect, useState,forwardRef } from 'react';
import {subDays,addDays} from 'date-fns';
import DatePicker from 'react-datepicker';

const compName='Calendar';
const Calendar = forwardRef(

  ({calendarName, selectDate},ref) =>  {

    const [date, setDate] = useState(null);
   
    useEffect(() => {
      
      console.log(compName+": Use effect[date] with selected value: ",date);
      
    
    }, [date]);


    useEffect(() => {

      if(selectDate!=null){
        setDate(new Date(selectDate));
      }else{
        setDate(null);
      }
      
      console.log(compName+": Use effect[] with selected value: ",selectDate);
      
    
    }, []);

    const getDate = () => {
      return date;
    };
  
    // Forward the ref to the parent component
    React.useImperativeHandle(ref, () => ({
      getDate,
    }));

    return (
      <>
          <DatePicker
                name={calendarName}
                selected={date}
                onChange={(date) => setDate(date)}
                holidays={[
                  { date: "2023-08-15", holidayName: "India's Independence Day" },
                  { date: "2023-12-31", holidayName: "New Year's Eve" },
                  { date: "2023-12-25", holidayName: "Christmas" },
                  { date: "2024-01-01", holidayName: "New Year's Day" },
                  { date: "2023-11-23", holidayName: "Thanksgiving Day" },
                  { date: "2023-12-25", holidayName: "Fake holiday" },        
                ]}
                isClearable
                placeholderText="Select date!"
                
                includeDateIntervals={[
                  { start: subDays(new Date(), 5), end: addDays(new Date(), 5) }]}
          />
  
      </>
    );
  }

)


export default Calendar;
