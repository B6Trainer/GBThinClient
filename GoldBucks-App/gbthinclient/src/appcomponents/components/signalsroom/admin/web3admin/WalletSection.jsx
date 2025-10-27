import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';


import WalletConnect from '@/appcomponents/components/web3/walletconnect';
import MatrixSection from './MatrixSection';
import EmergencyStopSection from './EmergencyStopSection';
import RewardApprovalStatus from '@/appcomponents/components/web3/rewardapprovalstatus';

function WalletSection() {
	return (
		<>
			<section>
				<Grid container spacing={3}>
					
					<Grid item xs={12} sm={12} md={6}>
						<WalletConnect />


					</Grid>
					
					<Grid item xs={12} sm={12} md={6}>
						<Grid container spacing={3}>
							<Grid item xs={12} sm={12} md={12}>
								<EmergencyStopSection/>
							</Grid>
						</Grid>
					</Grid>

				</Grid>
			</section>

			<section>
				<Grid container spacing={3}>			

					<Grid item xs={12} sm={12} md={6}>
					<RewardApprovalStatus/>
					</Grid>						
									
					<Grid item xs={12} sm={12} md={6}>					
						<MatrixSection/>	
					</Grid>

				</Grid>
			</section>
		
		</>

	);
}



export default WalletSection;
