import { useState, useEffect } from 'react';

const useDateTimeTicker = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return currentDate;
};

export default useDateTimeTicker;
