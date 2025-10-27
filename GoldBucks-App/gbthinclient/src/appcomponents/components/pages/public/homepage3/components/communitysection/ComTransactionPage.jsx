import { Link as RouterLink } from 'react-router-dom';
import { useState } from 'react';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';

import Box from '@mui/material/Box';


import CardHeader from '@basecomponents/cardHeader';
import ComingSoonOverlay from '@/appcomponents/components/signalsroom/matrix/comingsoonoverlay';
import { URI_PRD_BULKTRANSFER, URI_PRD_LINKGEN, URI_PRD_TOKENCONVERTOR } from '@/appcomponents/components/api/URL';
import MatrixPublicAPI from '@/appcomponents/components/api/matrixpublicapi';




const PRIMARY_PRODUCTS = [
	{
		rewardname: 'Total Members',
		bgcolor: 'tertiary.100',
		validity: 'Joiners List',
		url: URI_PRD_LINKGEN,
		active: false,
		desc: '0'
	},
	{
		rewardname: 'Rewards Delivered',
		bgcolor: 'warning.light',
		validity: '3 Months',		
		url: URI_PRD_BULKTRANSFER,
		active: false,
		desc: '0'
	},
	{
		rewardname: 'Slots Bought',
		bgcolor: 'success.300',
		validity: 'Free',
		url: URI_PRD_TOKENCONVERTOR,
		active: false,
		desc: '0'
	},
	{
		rewardname: 'Top Leaders',
		bgcolor: 'primary.300',
		validity: '3 Months',
		url: '#5F9FED',
		active: false,
		desc: 'See the high performers of the community'
	},


];

const PRODUCTS = [
	{
		title: 'Summary',
		palette: PRIMARY_PRODUCTS,
	},
];

const main=0;

function ComTransactionPage() {

  
	const {getPBPayment} = MatrixPublicAPI();
  
	const [paymentList, setPaymentList] = useState({ });
	const [fetchStatus, setFetchStatus] = useState(false);

	const fetchData = async () => {

        
        var addressValue=EMPTY_ADDRESS;
        const responsedata = await getPBPayment({                                             
                                            wallet_address:addressValue,                                                      
                                          });


        if( responsedata.responseCode === SUCCESS_CODE){
            
          setPaymentList( responsedata.respObject.payments_list);   
          setFetchStatus(true);
          console.log(`${compName}: Success on Fetch details. `,responsedata.respObject);

        }
        else{
          setFetchStatus(false);
          displayToastMessage(ERROR_TOAST,'Unable to fetch Payment details.');
          console.error(`${compName}: Unable to fetch details. ` + responsedata.responseMessage);
        }
   

  	}


	
	return (
		<>
			
				<Card type="section" className='background-glossy'>
					<CardHeader
						title="Community View"
						subtitle="What's happening in there?"
					>

					</CardHeader>
					

						{PRODUCTS.map(({ title, palette }) => (
						

								<Grid container spacing={3}>
								
								<Divider
									sx={{
										my: 1,
										mb: 3,
									}}
								/>
									{palette.map((product, i) => (
										<Grid item xs={12} sm={4} md={3} lg={3} key={i} paddingLeft={'20px'}>
											<RewardBox product={product} />
										</Grid>
									))}
								</Grid>
						
						))}
					
				</Card>

			
		</>
	);
}

function RewardBox({ product }) {
	const { rewardname, bgcolor, desc, validity, active, url } = product;
	return (
		<>

			<ComingSoonOverlay loading={!active}>
			<Stack  className='background-glossy' component={Card}	height="100%" p={1} direction="column" spacing={2} 
				sx={{
					overflow: 'visible',
					transition: 'all 0.5s',
					position: 'relative',
					border: main ? 2 : 0,
					borderColor: main ? 'primary.main' : 'border',
					'&:hover': {
						transform: 'translateY(-10px)',
					},
				}}
				
			>
			<Box
				className='background-glossy'
				width="100%"
				height={250}
				
				borderRadius={5}
				display="grid"
				justifyContent="center"
				alignItems="center"
				// component={RouterLink} to={url}
			>
				<Typography  justifyContent={'center'} fontSize={18} variant="body1">
					{rewardname}
				</Typography>
				<Typography  variant="subtitle1" fontSize={25}  className="textAnimate">{desc}</Typography>
			</Box>
			<Stack mt={2} direction="row" justifyContent="space-between" alignItems="baseline">
				<Typography variant="caption">{validity}</Typography>
				<Typography variant="subtitle1">Read More</Typography>
			</Stack>
			</Stack>

			</ComingSoonOverlay>
		</>
	);
}

function TypographyCard({ children }) {
	return (
		<Card
			variant="outlined"
			sx={{
				'&:hover': {
					boxShadow: 26,
				},
			}}
		>
			{children}
		</Card>
	);
}



export default ComTransactionPage;
