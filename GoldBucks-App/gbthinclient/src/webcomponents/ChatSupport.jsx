import { useEffect } from 'react';


function ChatSupport() {

  useEffect(() => {
    // Check if Tawk_API is not already initialized
    if (!window.Tawk_API) {
      window.Tawk_API = {};
      window.Tawk_LoadStart = new Date();
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://embed.tawk.to/67498b8b4304e3196aea53fe/1idrki6tq";
      script.charset = "UTF-8";
      script.setAttribute("crossorigin", "*");
      document.body.appendChild(script);
    }
  }, []);
  
  return (
      <>

      </>
  );
}

export default ChatSupport;
