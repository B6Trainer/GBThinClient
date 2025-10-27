import { useState } from 'react';
import { useSelector } from 'react-redux';


import getDefaultChartsColors from '@helpers/getDefaultChartsColors';
import Chart from 'react-apexcharts';

import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import QuestionMarkIcon from '@mui/icons-material/QuestionMark';
import { Alert } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Icons
// MUI
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';

import { maskWalletAddress } from '@/appcomponents/components/web3/web3util';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Popover from '@mui/material/Popover';



const compName='AppconfigContract';
const AppconfigContract = (props) => {

    
  const walletInfo = useSelector(state => state.userReducer.walletInfoSD);
     
 
	const adminAccess = props.adminAccess;
  const formData = props.formData;
  const handleFieldChange = props.handleFieldChange;

  //const formData = formData;

  const [web3ReqProcessing, setWeb3ReqProcessing] = useState(false);

  const handleSubmit = async (event) => {
		event.preventDefault();
		setWeb3ReqProcessing(true);

    await props.handleSubmit();

		setWeb3ReqProcessing(false);
		
	};



  return (
    <>

    <SectionContainer	>


      <Stack spacing={1} direction="column"
				height="100%" width={{ xs: '100%', md: '100%',}} pb={{xs: 30, md: 0,}}>


                 <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Typography variant="subtitle1" fontSize={30}>
                                        Community Admin Wallets                              
                      </Typography>
                 </Stack >

                 {/* <Typography variant="subtitle1" component="span">
                                    WEB 3.0
                                  </Typography> */}

                  {(walletInfo?.walletConnected) 
                        ?
                        (
                          <>
                          <Grid item xs={12} sm={12} md={12} sx={{position: 'relative',}}>

                            <Typography sx={{ marginBottom: '10px' }} variant="h6">Community Contract Owner address</Typography>
                            <Typography variant="body2" color="text.secondary">
                                {maskWalletAddress(formData?.owner_address)}
                            </Typography>
                          </Grid>
                          {
                            (adminAccess) ?
                            (
                              <>

                              <PannelBody formData={formData} handleFieldChange={handleFieldChange} />
                              <hr/>
                              {
                                (!web3ReqProcessing)?
                                (
                                  <>
                                    <Button variant="contained" size="medium" endIcon={<ChevronRightIcon />}
                                      sx={{width: 'fit-content',textTransform: 'uppercase',}}
                                      onClick={handleSubmit} 
                                    >
                                      Update
                                    </Button>
                                    </>
                                )
                                :
                                (
                                  <>
                                  <Button variant="contained" size="medium" endIcon={<ChevronRightIcon />}
                                    sx={{width: 'fit-content',textTransform: 'uppercase',}}
                                    disabled
                                  >
                                    Processing .. 
                                  </Button>

                                  </>
                                )



                              }

                        

                              
                              </>)
                            :
                            (<>
                            
                                    <Alert severity="info">		
                                            {/* ["error","info","success","warning"]*/}
                                    <Typography variant="h6">Please connect with the owner wallet</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Please connect your wallet, to use all the features.
                                    </Typography>
                                  </Alert> 
                            </>)
                          }
                          </>

                         )
                        :
                        (
                              <>


                                <Alert severity="info">		
                                          {/* ["error","info","success","warning"]*/}
                                  <Typography variant="h6">Wallet is not connected</Typography>
                                  <Typography variant="body2" color="text.secondary">
                                      Please connect your wallet, to use all the features.
                                  </Typography>
                                </Alert> 
                              
                          
                        
                          </>
                        )


                  }



      </Stack>



    </SectionContainer>


    </>
  );
}


function PannelBody(props) {
	
  var formData=props.formData;

	return (
    <>
      {console.log(compName+': Rendering.. ',formData)}

      <form>
        <Grid container spacing={2} mt={2} justifyContent="center">

				


          <WalletAddress name={'company_wallet'} title={'Company Wallet'} 
                          helptext={'This wallet is used to receive the company balance'}
                          label ={'Company Wallet'} handleFieldChange={props.handleFieldChange}
                          value={formData?.company_wallet}/>

          <WalletAddress name={'trading_wallet'} title={'Trading Wallet'} 
                          helptext={'This wallet is used to receive the Trading balance'}
                          label ={'Trading Wallet'} handleFieldChange={props.handleFieldChange}
                          value={formData?.trading_wallet}/>

          <WalletAddress name={'founder_wallet'} title={'Founder Wallet'} 
                          helptext={'This wallet is used to receive the Founder Share'}
                          label ={'Trading Wallet'} handleFieldChange={props.handleFieldChange}
                          value={formData?.founder_wallet}/>

				</Grid>
			</form>
    
    </>

	);
}

function WalletAddress({ name, title, helptext, label,handleFieldChange,value }) {


	return (
    <Grid item xs={12} sm={12} md={12} sx={{position: 'relative',}}>
    <Typography sx={{ marginBottom: '10px' }} variant="h6">{title}</Typography>
      <TextField required color="primary" size="small" name={name} fullWidth
        label={label}	variant="outlined" 
        helperText={helptext} 
        onChange={handleFieldChange}
        value = {value}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <AccountBalanceWalletIcon />
            </InputAdornment>
          ),}}
        />
      {/* <HelperPopover /> */}
    </Grid>
	);
}



function SectionContainer({ children }) {

  const background=<Chart
                      options={graphConfig.options}
                      series={graphConfig.series}
                      type="area"
                      style={{
                        position: 'absolute',
                        bottom: '-10px',
                        left: '-10px',
                        right: '-10px',
                      }}
                      width="100%"
                      height="70%"
                    />
	return (
		<Card
			sx={{
				position: 'relative',
				height: '100%',
			}}
		>
			<Box position="absolute" top="0" bottom="0" left="0" right="0">
				{/* {background} */}
			</Box>
			{children}
		</Card>
	);
}

const graphConfig = {
	options: {
		colors: getDefaultChartsColors(3),
		chart: {
			toolbar: {
				show: false,
			},
			sparkline: {
				enabled: true,
			},
			parentHeightOffset: 0,
		},
		stroke: {
			width: 2,
		},
		markers: {
			size: 5,
		},
		grid: {
			show: false,
		},
		xaxis: {
			show: false,
		},
		tooltip: {
			enabled: false,
		},
		yaxis: {
			show: false,
		},
	},
	series: [
		{
			name: 'series-1',
			data: [1, 3, 2, 3, 2, 4, 5, 7],
		},
		{
			name: 'series-2',
			data: [1, 2, 1, 2, 1, 2, 3, 4],
		},
	],
};

function HelperPopover() {
	const [anchorEl, setAnchorEl] = useState(null);

	const handlePopoverOpen = (event) => {
		setAnchorEl(event.currentTarget);
	};

	const handlePopoverClose = () => {
		setAnchorEl(null);
	};

	const open = Boolean(anchorEl);
	return (
		<div
			style={{
				position: 'absolute',
				top: 7,
				right: -9,
			}}
		>
			<Avatar
				sx={{
					bgcolor: 'primary.main',
					width: 20,
					height: 20,
				}}
				aria-owns={open ? 'mouse-over-popover' : undefined}
				aria-haspopup="true"
				onMouseEnter={handlePopoverOpen}
				onMouseLeave={handlePopoverClose}
			>
				<QuestionMarkIcon fontSize="small" sx={{ fontSize: 15, color: 'primary.contrastText' }} />
			</Avatar>

			<Popover
				id="mouse-over-popover"
				sx={{
					pointerEvents: 'none',
				}}
				open={open}
				anchorEl={anchorEl}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'left',
				}}
				transformOrigin={{
					vertical: 'top',
					horizontal: 'left',
				}}
				onClose={handlePopoverClose}
				disableRestoreFocus
			>
				<Stack
					spacing={1}
					/* borderTop={3}
					borderColor="info.main" */
					p={2}
				>
					<Typography variant="subtitle1">Cuadro de ayuda popover</Typography>
					<Divider />
					{[1, 2, 3, 4, 5].map((model, index) => (
						<Typography key={index}>
							• Ayuda {model} -{' '}
							<Typography variant="caption" color="textSecondary">
								descripcion {model}
							</Typography>
						</Typography>
					))}
				</Stack>
			</Popover>
		</div>
	);
}


export default AppconfigContract;
