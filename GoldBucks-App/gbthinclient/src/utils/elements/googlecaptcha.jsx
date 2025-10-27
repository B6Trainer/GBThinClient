import React, { useState ,useEffect} from 'react';
import ReCAPTCHA from "react-google-recaptcha";

// assets

//import { GOOGLE_CAPTCHA_KEY } from '../appconfig';
import AppUtil from "../helpers/apputils";
import { Checkbox, Typography } from "@mui/material";


function GoogleCaptcha(props) {

	const captchaCallBack = props.captchaCallBack;
    const {getGoogleCaptchaKey} = AppUtil();
    const googleCaptchaKey=getGoogleCaptchaKey();

    const [humanCheckEnable, setHumanCheckEnable] = useState(true);

	function onCaptchaChange(value) {
		console.log("Captcha generated value:", value);

        if(captchaCallBack){
            if(value){
                captchaCallBack(true);
            }else{
                captchaCallBack(false);
            }
        }
	}

    function onHumanCheck(value) {
		console.log("Captcha generated value:", value);

        setHumanCheckEnable(false);
        onCaptchaChange('Dummy');
	}




	return (
        <>
            
            {
                //console.log("Captcha Key:", getGoogleCaptchaKey())
            
            }
            

            {

                (getGoogleCaptchaKey())?
                (
                    <>
                        <ReCAPTCHA sitekey={getGoogleCaptchaKey()} onChange={onCaptchaChange}/> 
                    </>
                )
                :
                (
                    <>
                    <Typography htmlFor="humancheck" variant="caption" component="label" color={'black'}>
                        <Checkbox
                            disabled={!humanCheckEnable}
                            color="primary"
                            name="humancheck"
                            inputProps={{
                                'aria-label': 'Mostrar/Ocultar contraseña',
                                id: 'humancheck',
                            }}
                            onClick={(e) => onHumanCheck()}
                        />
                        I am a Human
                    </Typography>
                    </>
                )
            }
            
        </>
	);
}

export default GoogleCaptcha;
