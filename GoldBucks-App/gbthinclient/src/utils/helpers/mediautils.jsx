import React, { useState ,useEffect} from 'react';
import {useSelector,useDispatch} from 'react-redux';


import { FaceBookLink, InstagramLink, telegramLink, TwitterLink, Website, youtubeLink } from '@/utils/constants/appconstants';

const compName='MediaUtil';
const MediaUtil = () => {

  const appGeneralSettingList=useSelector(state => state.appdataReducer.generalSettingListSD);
  
  console.log(compName+`: App Setting data`,appGeneralSettingList);

  const [appSettingData, setAppSettingData] = useState({ });
  const saveFormData = ( name, value) => {
      console.log(`${compName}: Saving AppConfig -- Name:'${name}' Value:'${value}' `);
      setAppSettingData((prevSelItem) => ({
      ...prevSelItem,[name]: value,
      })); 
  };


  const getAppData = (key) => {
    if (!Array.isArray(appGeneralSettingList)) {
      console.error(compName+" appSettingList is not an array");
      return undefined;
    }
  
    // Log the array for inspection
    console.log(compName+" Searching for key in appSettingList", appGeneralSettingList);
  
    const foundItem = appGeneralSettingList.find(item => item.key === key);
    return foundItem ? foundItem.value : undefined; // Return value or undefined if not found
  };


  const messageTemplate = `Hello there!
{MESSAGE}
Best Regards,
{Name}

Follow us
{Website}
{TelegramLink}
{YouTubeLink}
{FaceBookLink}
{InstagramLink}
{TwitterLink}
`;

const createMessage = (message,senderName) => {
  return messageTemplate
    .replace('{MESSAGE}', message)
    .replace('{Name}', senderName)
    .replace('{Website}', Website)
    .replace('{TelegramLink}', telegramLink)
    .replace('{YouTubeLink}', youtubeLink)
    .replace('{InstagramLink}', InstagramLink)
    .replace('{FaceBookLink}', FaceBookLink)
    .replace('{TwitterLink}', TwitterLink);
  };

  const createEncodeMessage = (url, name) => {
  const message = createMessage(url, name);
  return encodeURIComponent(message);
  };


	const shareOnWhatsApp = (message,sender) => {
    const senderName=(sender)?sender:'Member';
		const encodedMessage = createEncodeMessage(message,senderName);
		const url = `https://wa.me/?text=${encodedMessage}`;
		window.open(url, '_blank');
	};


  const shareOnTelegram = (message,sender) => {
    const senderName=(sender)?sender:'Member';
		const encodedMessage = createEncodeMessage(message,senderName);
		const tgAppUrl = `tg://msg_url?url=${encodedMessage}`;
		const webUrl = `https://t.me/share/url?url=${encodedMessage}`;
		let appOpened = false;
	
		// Attempt to open Telegram app
		window.location.href = tgAppUrl;
	
		// Check if the app was opened
		const checkAppOpen = () => {
			if (!appOpened) {
				// Open the fallback if app didn't open
				window.open(webUrl, '_blank');
			}
		};
	
		// If the user is taken to the Telegram app, this delay should be enough to prevent fallback
		setTimeout(checkAppOpen, 500);
	
		// Mark appOpened as true if user navigates away
		window.addEventListener('blur', () => {
			appOpened = true;
		});
	};


  return {
    shareOnWhatsApp,shareOnTelegram

  };

}
export default MediaUtil;




