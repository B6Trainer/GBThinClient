import { copyToClipboard2 } from '@/appcomponents/components/utils/util';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import MediaUtil from '@/utils/helpers/mediautils';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import LoginIcon from '@mui/icons-material/Login';
import TelegramIcon from '@mui/icons-material/Telegram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Button, CircularProgress, IconButton, LinearProgress, Stack, Tooltip } from '@mui/material';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

const compName='ZoomInvite: ';
export default function ZoomInvite(props) {

  const {shareOnWhatsApp,shareOnTelegram} = MediaUtil();
  const title=`Zoom Invite`;
  const message = `GoldBucks cordially invites you to join our Zoom Product Meetings.`;
  const desc = `Opportunity to explore our community and discover our products.`;
  
  const zoomlink='https://us05web.zoom.us/j/82200507748?pwd=0S73Nz4fOd2Vosux2N1nUWoFCX29cx.1';

  const [isLoading, setIsLoading] = useState(false);

  const joinmeeting = async () => {
    setIsLoading(true);
    window.open(zoomlink, '_blank');        
    setIsLoading(false);
  };

  const zoomTime=`8:00 pm India Time`;
  const zoomMeetingDate=`All Sundays, Wednesdays & Fridays`;
  
const messageTemplate = `
Goldbucks cordially invites you to join Product presentation Zoom Meeting.
Please click on the below link to join!

{URL}

${zoomTime}
${zoomMeetingDate}
`;
	
	  // Function to replace placeholders dynamically
	  const createMessage = (url) => {
		return messageTemplate
		  .replace('{URL}', url)

	  };


	const sendInWhatsApp = (refurl) => {
		const message = createMessage(refurl);
		shareOnWhatsApp(message,'GoldBucks Team');
	};
	

	const sendInTelegram = (refurl) => {
		const message = createMessage(refurl);
		shareOnTelegram(message,'GoldBucks Team');
	};

  const iconColor = 'white';
  return (

      <>
         
          {isLoading &&  <LinearProgress color={'primary'} />}
          <WaitingOverlay loading={isLoading}>      
          <Stack direction="column" alignItems="center" justifyContent="space-between">
             
             <header className="modal-header">
              <Typography  id="transition-modal-title" variant="h3" component="h3" >
                    {title}
              </Typography>
             </header>


              <Typography  sx={{ mt: 2 , mb: 1}} id="transition-modal-title" variant="h5" component="h5" color={'white'}>
                  {message}
              </Typography>
              <Typography  sx={{ mt: 1 , mb: 0}} id="transition-modal-title" variant="h5" component="h5" color={'white'}>
                  {zoomTime}
              </Typography>
              <Typography  sx={{ mb: 1}} id="transition-modal-title" variant="h5" component="h5" color={'white'}>
                  {zoomMeetingDate}
              </Typography>

              <div className="img">
                    <img src="/webcomponents/img/general/zoominvite2.jpg" alt="" className="img-fluid"  style={{ width: "250px", height: "200px" }}/>                    
              </div>

              {/* <Typography id="transition-modal-description" sx={{ mt: 2 , mb: 1}} variant="h5" component="h5" color={'white'}>
                {desc}
              </Typography> */}
              <br/>

              <Button
                sx={{display: "flex", alignItems: "center", justifyContent: "center",
                  height: "100%", color: 'primary.contrastText',
                  ' &:not(:disabled)': {
                    background: (theme) =>
                      `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
                  },
                  '&:hover': {
                    background: (theme) =>
                      `linear-gradient(90deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
                  },
                }}
                type="submit" variant="outline" disabled={isLoading} onClick={(e) => joinmeeting(e)}
                endIcon={
                  isLoading ? (
                    <CircularProgress color="secondary" size={25} sx={{my: 'auto',}}/>
                  ) : (<LoginIcon />)
                }
                fullWidth color="primary"
              >
                Join Meeting
              </Button>           

            </Stack>

            <Stack sx={{ mt: 2 , mb: 1}} direction="row" alignItems="center" justifyContent="space-between">


								<Typography textAlign="center" variant="h6" component="h6" color={'white'}>
									{`Share Meeting Link:` }
								</Typography>

								<Tooltip title="Copy">
									<IconButton  onClick={()=>copyToClipboard2(zoomlink)}>
									<ContentCopyIcon sx={{ color: iconColor }}/>
									</IconButton>
								</Tooltip>

								<Tooltip title="Share on WhatsApp">
									<IconButton onClick={()=>sendInWhatsApp(zoomlink)}>
									<WhatsAppIcon sx={{ color: iconColor }}/>
									</IconButton>
								</Tooltip>

								<Tooltip title="Share on Telegram">
									<IconButton onClick={()=>sendInTelegram(zoomlink)}>
									<TelegramIcon sx={{ color: iconColor }}/>
									</IconButton>
								</Tooltip>

							</Stack>
          </WaitingOverlay>


      </>

  );
}
