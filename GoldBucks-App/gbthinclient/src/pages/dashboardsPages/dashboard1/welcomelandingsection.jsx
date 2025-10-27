import { useSelector } from 'react-redux';
import React, {useState, useEffect} from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

import AppUtil from '@/utils/helpers/apputils';
import ProductsLandingPage from './ProductsLandingPage';
import { IconButton } from '@mui/material';
import { copyToClipboard2 } from '@/appcomponents/components/utils/util';

const compName='WelcomeLandingSection';
function WelcomeLandingSection() {

	const userInfo = useSelector(state => state.userReducer.userSD);	
	const userName=userInfo?.nick_name;
	const { generateAccountReferral, shortenString} = AppUtil();   
	const [refURL, setRefURL] = useState(undefined);

	const fetchData = async () => {

		// console.log('User info : ',userInfo);

		let refURL ='Not available';

		if(userInfo?.email){

			const userid=(userInfo?.user_acc?.id)?userInfo?.user_acc?.id:undefined;
		
			refURL = (userid)?generateAccountReferral(userid):'Not available'; 
			setRefURL(refURL);
			console.log(compName+' Reference url generated : ',refURL);
		
		}else{
			console.log(compName+' User info not available : ',userInfo);
		}
	   
	
	}

	useEffect(() => {    
		console.log(compName+": Use effect[] initialising");   
		fetchData();   
	}, []);
	
	useEffect(() => {    
		console.log(compName+": Use effect[userInfo] initialising");   
		fetchData();   
	}, [userInfo]);

	return (
		<section>

			<Typography variant="h3" >
					Hello, {userName}!
			</Typography>
			<Stack spacing={3} direction={'row'}>

				<Typography variant="body2" fontSize={15}>
					How are you doing today? 
				</Typography>
			
				<IconButton spacing={2} size="small" title='Copy Referral Link' onClick={() => copyToClipboard2(refURL)}>								
							<Typography textAlign="center" variant="body2" component="h6">
								Copy Referral Link -   				
							</Typography>
							<ContentCopyIcon fontSize='small' />	
							<Typography variant="subtitle2" fontSize={12}>
								{ shortenString(refURL)}
							</Typography>		
				</IconButton>  



			</Stack>


				
			<Grid container spacing={3}>
				
				<Grid item xs={12} sm={12} md={12}>
					<ProductsLandingPage />					
				</Grid>

			</Grid>
		</section>
	);
}

function SectionContainer({ children, background }) {
	return (
		<Card
			sx={{
				position: 'relative',
				height: '100%',
			}}
		>
			<Box position="absolute" top="0" bottom="0" left="0" right="0">
				{background}
			</Box>
			{children}
		</Card>
	);
}




export default WelcomeLandingSection;
