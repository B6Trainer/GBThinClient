import React from 'react';

const TimeAgo = ({ inputDate }) => {
  // Function to calculate the time difference using UTC
  const timeAgo = (dateString) => {
    // Create a UTC date for now
    const nowUTC = new Date(Date.UTC(
      new Date().getUTCFullYear(),
      new Date().getUTCMonth(),
      new Date().getUTCDate(),
      new Date().getUTCHours(),
      new Date().getUTCMinutes(),
      new Date().getUTCSeconds()
    ));

    const inputTime = new Date(dateString); // Parse the input date (assumed to be in UTC)

    // Get the time difference in seconds
    const diffInSeconds = Math.floor((nowUTC.getTime() - inputTime.getTime()) / 1000);

    // Time constants
    const secondsInMinute = 60;
    const secondsInHour = secondsInMinute * 60;
    const secondsInDay = secondsInHour * 24;
    const secondsInWeek = secondsInDay * 7;
    const secondsInMonth = secondsInDay * 30; // Approximate

    if (diffInSeconds < secondsInMinute) {
      return `${diffInSeconds} sec ago`;
    } else if (diffInSeconds < secondsInHour) {
      const minutes = Math.floor(diffInSeconds / secondsInMinute);
      return `${minutes} min ago`;
    } else if (diffInSeconds < secondsInDay) {
      const hours = Math.floor(diffInSeconds / secondsInHour);
      return `${hours} hr ago`;
    } else if (diffInSeconds < secondsInWeek) {
      const days = Math.floor(diffInSeconds / secondsInDay);
      return `${days} day${days > 1 ? 's' : ''} ago`;
    } else if (diffInSeconds < secondsInMonth) {
      const weeks = Math.floor(diffInSeconds / secondsInWeek);
      return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    } else {
      const months = Math.floor(diffInSeconds / secondsInMonth);
      return `${months} month${months > 1 ? 's' : ''} ago`;
    }
  };

  return <>{timeAgo(inputDate)}</>;
};


export default TimeAgo;
