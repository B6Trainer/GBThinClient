import { useLocation, Link } from 'react-router-dom';
// MUI
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

// Icons
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';

function ErrorBoundary() {
	return (
		<Stack
			px={5}
			direction="column"
			spacing={2}
			justifyContent="center"
			alignItems="center"
			minHeight="100vh"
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
				Error
			</Typography>
			{/* <Typography variant="h2" color="inherit">
				Page not found
			</Typography> */}
			<Typography variant="h2" color="inherit">
				Oopps. Something went wrong.
			</Typography>
			{/* <Typography variant="body2" color="inherit">
				You may have mistyped the address or the page may have moved.
			</Typography> */}
			<Typography variant="body2" color="inherit">
				There was an unexpected error. Go back, or choose a new direction
			</Typography>
			<SentimentVeryDissatisfiedIcon
				sx={{
					fontSize: 50,
				}}
			/>
			<Button variant="outlined" size="small" component={Link} to="/">
				BACK TO HOME
			</Button>
      <Button variant="outlined" size="small" component={Link} to="/pages/login">
				TRY RE-LOGIN
			</Button>
			<Typography variant="caption">© Copyright 2024. All Rights Reserved.</Typography>
		</Stack>
	);
}

export default ErrorBoundary;
