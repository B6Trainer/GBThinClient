import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

import { copyToClipboard2 } from '@/appcomponents/components/utils/util';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import MediaUtil from '@/utils/helpers/mediautils';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import LoginIcon from '@mui/icons-material/Login';
import TelegramIcon from '@mui/icons-material/Telegram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Button, CircularProgress, Grid, IconButton, LinearProgress, Stack, Tooltip } from '@mui/material';
import Typography from '@mui/material/Typography';
import WalletAPI from '@/appcomponents/components/api/walletapi';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';


const compName='GoldRateDisplay: ';
export default function GoldRateDisplay(props) {

  const userInfo = useSelector(state => state.userReducer.userSD)
  
  const title=`Gold Rate`;
  const message = `The below Gold rates are international gold market rate`;
      

  const [isLoading, setIsLoading] = useState(false);

  const {getGoldRate} = WalletAPI();

  const [goldRateData, setGoldRateData] = useState();
  const [goldRate, setGoldRate] = useState(0.0);
  const [goldOunceRate, setGoldOunceRate] = useState(0.0);


    const fetchData = async () => {
  
          const responsedata = await getGoldRate({                                             
                                             email:userInfo?.email,                                                     
                                            });
  
          if( responsedata.responseCode === SUCCESS_CODE){        
            let goldRateData= responsedata.respObject.gold_rate;
            setGoldRateData(goldRateData); 
            let rate =(goldRateData)?goldRateData?.gold_rate:0.0;
            setGoldRate(rate);
            let ouncerate =(goldRateData)?goldRateData?.gold_ounce_rate:0.0;
            setGoldOunceRate(ouncerate);
            console.log(`${compName}: Gold Rate fetch completed. `,responsedata.respObject);
          }
          else{          
            setGoldRate(0.0);
            console.error(`${compName}: Unable to fetch Gold Rate. ` + responsedata.responseMessage);
          }
     
    }
  
    useEffect(() => {          
      console.log(compName+": Use effect[] initialising");    
      fetchData();  
    }, []);

  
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


              <Grid container direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                                    
                <Grid item xs={9} >
  
                  <Typography sx={{ mt: 1 , mb: 4}} id="transition-modal-title" variant="h4" component="h4" color={'yellow'}>
                    {`GBXAU price : ${goldRate} USDT`}
                  </Typography>

                  <Typography sx={{ mt: 1 , mb: 0}} id="transition-modal-title" variant="h5" component="h5" color={'white'}>
                    {`Gold Gram rate : ${goldRate} USDT`}
                  </Typography>
                  <Typography sx={{ mt: 1 , mb: 0}} id="transition-modal-title" variant="h5" component="h5" color={'white'}>
                    {`Gold Ounce rate: ${goldOunceRate} USDT`}
                  </Typography>
                </Grid>

              </Grid>

              <br/>

              {/* <Button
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
                Buy Gold Token
              </Button>            */}

            </Stack>

            {/* <Stack sx={{ mt: 2 , mb: 1}} direction="row" alignItems="center" justifyContent="space-between">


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

							</Stack> */}
          </WaitingOverlay>


      </>

  );
}
