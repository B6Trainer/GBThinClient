import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';



import WalletConnect from '@/appcomponents/components/web3/walletconnect';
import MatrixSection from '../MatrixSection';
import IMManagerPosition from '@/appcomponents/components/pages/IMManagerPosition';

function IMUSDManagerSection() {
	return (
		<section>
			<Grid container spacing={3}>
				<Grid item xs={12} sm={12} md={6}>
					<IMManagerPosition view={true}/>
				</Grid>
				<Grid item xs={12} sm={12} md={6}>
					<Grid container spacing={3}>
						<Grid item xs={12} sm={12} md={12}>
							<MatrixSection/>
						</Grid>

					</Grid>
				</Grid>
			</Grid>
		</section>
	);
}



export default IMUSDManagerSection;
