// MUI
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Icons
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
// assets

const compName='Footer';
function Footer() {



	return (
		<Box py={1} borderTop={1} borderColor="warning.light">
			<Container maxWidth="lg" component={Stack} direction="column" spacing={2}>

				<Stack direction={{ lg: 'row' }} justifyContent="space-between" alignItems="center" flexWrap="wrap">
					<Typography variant="subtitle1" textAlign="center">
						Copyright 2024 © Gold Bucks
					</Typography>
					<Typography variant="subtitle1" textAlign="center">
						Trust in {' '}
						<Link
							underline="hover"
							sx={{
								cursor: 'pointer',
							}}
							href="https://en.wikipedia.org/wiki/Gold"
							target="_blank"
							rel="noreferrer noopener"
							fontWeight="medium"
							color="warning.light"
						>
							GOLD
						</Link>{' '}
					</Typography>
					{/* <Typography variant="subtitle1" textAlign="center">
						💻 - Build by{' '}
						<Link
							underline="hover"
							sx={{
								cursor: 'pointer',
							}}
							href="https://google.com/"
							target="_blank"
							rel="noreferrer noopener"
							fontWeight="medium"
						>
							@InfinitoMetaAI
						</Link>{' '}
						con 💛 &#x1F1F2;&#x1F1FD;
						
					</Typography> */}
				</Stack>
			</Container>
		</Box>
	);
}

function ContactLink({ Icon, text }) {
	return (
		<Stack spacing={1} alignItems="center" direction="row">
			<Icon
				//color="primary"
				//color='warning.light'
				sx={{
					mr: 3,
					color:'warning.light'
				}}
			/>
			<Typography variant="body1">{text}</Typography>
		</Stack>
	);
}

function FooterLink({ text }) {
	return (
		<Link
			variant="body2"
			fontWeight="300"
			href="#!"
			underline="hover"
			sx={{
				color: 'text.primary',
				'&:hover': {
					'& svg': {
						opacity: '1',
						ml: 2,
					},
				},
				'&::before': {
					content: '""',
					display: 'inline-block',
					borderRadius: '50%',
					bgcolor: 'primary.main',
					width: '4px',
					height: '4px',
					mb: '2px',
					mr: 2,
				},
			}}
		>
			{/* <span style={{ marginRight: '15px' }}>•</span> */}
			{text}
			<ArrowForwardIosIcon
				color="primary"
				sx={{
					transition: '0.3s',
					fontSize: '11px',
					ml: 0,
					opacity: '0',
				}}
			/>
		</Link>
	);
}

export default Footer;
