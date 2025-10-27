import { Link as RouterLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';

import Box from '@mui/material/Box';

import ComingSoonOverlay from '@/appcomponents/components/signalsroom/matrix/comingsoonoverlay';
import { URI_AFFILIATOR_DIRECTS, URI_AFFILIATOR_EARNINGS, URI_AFFILIATOR_NODES, URI_ALL_WALLETS, URI_MEMBER_DIRECTS, URI_MEMBER_EARNINGS, URI_MEMBER_NODES, URI_MFP_NODES, URI_MY_AFFILIATES, URI_PRD_BULKTRANSFER, URI_PRD_LINKGEN, URI_PRD_TOKENCONVERTOR, URI_SFP_COMNODES, URI_SFP_NODES } from '@/appcomponents/components/api/URL';
import { copyToClipboard2 } from '@/appcomponents/components/utils/util';
import MediaUtil from '@/utils/helpers/mediautils';
import AppUtil from '@/utils/helpers/apputils';
import { IconButton, Tooltip } from '@mui/material';
import TelegramIcon from '@mui/icons-material/Telegram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

const MEMBER_SECTION = [
	{
		quickLinkName: 'My Nodes',
		bgcolor: 'tertiary.100',
		validity: 'Community',
		url: URI_MEMBER_NODES,
		active: true,
		desc: 'Check your nodes'
	},
	{
		quickLinkName: 'My Wallets',
		bgcolor: 'tertiary.100',
		validity: 'Wallets',
		url: URI_ALL_WALLETS,
		active: true,
		desc: 'Check your Wallets'
	},
	{
		quickLinkName: 'My Earnings',
		bgcolor: 'warning.light',
		validity: 'All earnings',		
		url: URI_MEMBER_EARNINGS,
		active: true,
		desc: 'All earnings.'
	},
	{
		quickLinkName: 'My Referrals',
		bgcolor: 'success.300',
		validity: 'Team',
		url: URI_MEMBER_DIRECTS,
		active: true,
		desc: 'Your direct referrals'
	},


];


const SFP_SECTION = [
	{
		quickLinkName: 'Franchisee Node',
		bgcolor: 'tertiary.100',
		validity: 'SFP Node',
		url: URI_SFP_NODES,
		active: true,
		desc: 'Check your node'
	},

	{
		quickLinkName: 'All Nodes',
		bgcolor: 'success.300',
		validity: 'Team',
		url: URI_SFP_COMNODES,
		active: true,
		desc: 'Your all nodes'
	},



];

const PRODUCTS = [
	{
		title: 'Community Section',
		palette: MEMBER_SECTION,
	},
	{
		title: 'Franchisee Section',
		palette: SFP_SECTION,
	},
	
];

const main=0;

function HomeLandingPage() {
	return (
		<>
			

			<Stack  p={1} direction="column" spacing={3} >		
				{PRODUCTS.map(({ title, palette }) => (
				<Card type="section" className='background-glossy' >
					<>
						<Stack  p={2} >	
						<Typography justifyContent={'center'}  variant="h3">
							{title}
						</Typography>

						<Divider sx={{my: 1,mb: 3,}} />

						<Grid container spacing={3}>
							<Divider sx={{my: 1,mb: 3,}} />
							
								{palette.map((product, i) => (
									<Grid item xs={6} sm={4} md={3} lg={3} key={i} paddingLeft={'20px'}>
										<QuickLinkBox product={product} />
									</Grid>
								))}
						</Grid>
						</Stack>
					</>
				</Card>
				
				))}
			</Stack>
					
			<Stack  p={1} direction="column" spacing={3} >		
				<AffiliateSection/>	
			</Stack>
	

			
		</>
	);
}

function QuickLinkBox({ product }) {
	const { quickLinkName, bgcolor, desc, validity, active, url } = product;
	return (
		<>

			<ComingSoonOverlay loading={!active}>
			<Stack  component={Card}	height="100%" p={1} direction="column" spacing={2} 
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
				width="100%"							
				borderRadius={5}
				display="grid"
				justifyContent="center"
				alignItems="center"
				component={RouterLink} to={url}
			>
				<Typography justifyContent={'center'}  variant="h4">
					{quickLinkName}
				</Typography>
				{/* <Typography  variant="body2">{desc}</Typography> */}
			</Box>
			<Stack mt={2} direction="row" justifyContent="space-between" alignItems="baseline">
				<Typography variant="caption">{validity}</Typography>
				<Typography variant="subtitle2">Know More</Typography>
			</Stack>
			</Stack>

			</ComingSoonOverlay>
		</>
	);
}


function AffiliateSection(props) {
	
	const userInfo = useSelector(state => state.userReducer.userSD);	
	const matrixInfo = useSelector(state => state.userReducer.matrixInfoSD);
	const userAcc=userInfo?.user_acc;  
  
	const primaryNodeid=(userAcc?.primary_node_id)?userAcc?.primary_node_id:undefined;

	
	const {shareOnWhatsApp,shareOnTelegram} = MediaUtil();	
	const { generateSimpleAffliatorReferral} = AppUtil();   


	const encoded_id=matrixInfo?.find(option => option.id === primaryNodeid)?.encoded_id;
	let refURL = (encoded_id)?generateSimpleAffliatorReferral(encoded_id):'Not available'; 
	

	const messageTemplate = `
I am happy to invite you as affiliate of Goldbucks.
Please click on the below link to join!

{URL}
`;

const affiliateList={
						quickLinkName: 'My Affiliates',
						bgcolor: 'tertiary.100',
						validity: 'Community',
						url: URI_MY_AFFILIATES,
						active: true,
						desc: 'Check your Affiliates'
					}
	  // Function to replace placeholders dynamically
	  const createMessage = (url) => {
		return messageTemplate
		  .replace('{URL}', url)

	  };
	
	const sendInWhatsApp = (refurl) => {
		const message = createMessage(refurl);
		shareOnWhatsApp(message,userInfo?.nick_name);
	};
	

	const sendInTelegram = (refurl) => {
		const message = createMessage(refurl);
		shareOnTelegram(message,userInfo?.nick_name);
	};

	return (
		<>
				<Card type="section" className='background-glossy' >
					<>
						<Stack  p={2} >	
						
							<Typography justifyContent={'center'}  variant="h3">
								{`Affiliates Section`}
							</Typography>

							<Divider sx={{my: 1,mb: 3,}} />

							<Grid container spacing={3}>
									<Divider sx={{my: 1,mb: 3,}} />
																
									<Grid item xs={6} sm={4} md={3} lg={3}  paddingLeft={'20px'}>
										<Stack direction="row" alignItems="center" justifyContent="space-between">

											<Typography textAlign="center" variant="h6" component="h6">
												{`Affliate Referral Url:` }
											</Typography>

											<Tooltip title="Copy">
												<IconButton color="primary" onClick={()=>copyToClipboard2(refURL)}>
												<ContentCopyIcon />
												</IconButton>
											</Tooltip>

											<Tooltip title="Share on WhatsApp">
												<IconButton color="primary" onClick={()=>sendInWhatsApp(refURL)}>
												<WhatsAppIcon />
												</IconButton>
											</Tooltip>

											<Tooltip title="Share on Telegram">
												<IconButton color="secondary" onClick={()=>sendInTelegram(refURL)}>
												<TelegramIcon />
												</IconButton>
											</Tooltip>

										</Stack>
									</Grid>								
							</Grid>

						</Stack>

						<QuickLinkBox product={affiliateList} />

					</>
				</Card>

		</>
	);
}



export default HomeLandingPage;
