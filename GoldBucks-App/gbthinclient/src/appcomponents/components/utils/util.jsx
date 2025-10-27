
export const formatDate = (date) => {
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = date.getFullYear();
  return `${day}${month}${year}`;
};


export const saveLocalData = (key, value) => {  
  localStorage.setItem(key, value);
};

export const getLocalData = (key) => {
  return localStorage.getItem(key);
};

// Function to copy text to clipboard
export const copyToClipboard2 = (text) => {
  navigator.clipboard.writeText(text)
    .then(() => {
      alert("Copied to clipboard: " + text);
      return true;
    })
    .catch(err => {
      console.error('Unable to copy text: ', err);
      return false;
    });
};
