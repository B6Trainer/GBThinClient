import calcHeaderHeight from '@helpers/layoutHeight';
// MUI
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

// Icons
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';

function Page403() {
	return (
		<Stack
			px={5}
			direction="column"
			spacing={1}
			justifyContent="center"
			alignItems="center"
			minHeight={`calc(100vh - ${calcHeaderHeight('header')})`}
			color="text.tertiary"
		>
			<Typography
				variant="h1"
				fontSize={150}
				borderBottom={1}
				sx={{
					textDecoration: 'dotted underline',
				}}
			>
				403
			</Typography>
			{/* <Typography variant="h2" color="inherit">
				Page not found
			</Typography> */}
			<Typography variant="h2" >
				We are sorry...
			</Typography>
			{/* <Typography variant="body2" color="inherit">
				You may have mistyped the address or the page may have moved.
			</Typography> */}
			<Typography variant="body2" >
			The page you are trying to access is restricted.
			</Typography>
			<Typography variant="body2" >
			Please contact the support.
			</Typography>
			<SentimentVeryDissatisfiedIcon
				sx={{
					fontSize: 110,
				}}
			/>
			<Typography variant="caption">© Copyright 2024. All Rights Reserved. Gold Bucks</Typography>
		</Stack>
	);
}

export default Page403;
