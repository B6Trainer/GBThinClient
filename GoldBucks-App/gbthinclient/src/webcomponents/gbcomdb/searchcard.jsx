import { useEffect, useState } from 'react';


import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';


import { copyToClipboard2 } from '@/appcomponents/components/utils/util';
import CardHeader from '@basecomponents/cardHeader';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import SearchIcon from '@mui/icons-material/Search';
import { Button, Divider, IconButton, TextField } from '@mui/material';
import AppUtil from '@/utils/helpers/apputils';
import { matrixTopUpValue_DDOptions } from '@/appcomponents/components/signalsroom/matrix/matrixconfig';


const compName='SearchCard';
function SearchCard(props) {
	
	const node = props?.node;  	
	const nodeEarnings = props?.nodeEarnings;  	
	
	const { generateSimpleAccountReferral} = AppUtil();   
	var [selectedNode, setSelectedNode] = useState(node?.node_id || '');  
	const refURL = (node?.encoded_id)?generateSimpleAccountReferral(node?.encoded_id):'Not available'; 
	

	useEffect(() => {    
		
		console.log(compName+": Use effect[nodeEarnings] initialising",node);    

	}, [node]);


	const search = () => {        
		props.search(selectedNode);
	};

	const handleFieldChange = (e) => {
		const { name, value } = e.target;    
		setSelectedNode(value)        
	};

	const getSlotDisplayValue = () => {
		const nodeSlot=node?.topup_level?.toString();
		const option = matrixTopUpValue_DDOptions.find((item) => item.code === nodeSlot);
		return option ? `${option.displayValue}` : 'Not available';
	};

	return (

		<>
			<Card type="none">
				<Stack direction="column" spacing={0} px={3} pt={3}>
					<CardHeader title="Search Node" size="small" />

					<Stack direction="row" alignItems="center" spacing={0.5}>

							<Stack my={1} direction={{ xs: 'row', sm: 'row' }}
											spacing={2}
											alignItems="center"
											justifyContent="space-between">


									<TextField variant="outlined" fullWidth name='node_id'								 
										value={selectedNode || ''} onChange={handleFieldChange} />							

									<Button  disableElevation variant="contained" endIcon={<SearchIcon />} onClick={search}/>									
									
							</Stack>
					</Stack>


					{
						(node)&&
						<>
								<Divider sx={{ borderColor: 'primary.light', my: 1 }} />
								<Stack my={1}
									direction={{ xs: 'row', sm: 'row' }}
									spacing={3}
									alignItems="center"
									justifyContent="space-between"
								>

									<Typography variant="subtitle1">{` ${node?.node_id || ''}`}</Typography>
									
									<IconButton size="small" title='Referal URL' onClick={() => copyToClipboard2(refURL)}>
											<ContentCopyIcon fontSize='small' color="info"/>					
											<Typography textAlign="center" variant="h6" component="h6">
												{`Copy referral link` }
											</Typography>
									</IconButton>  

								</Stack>
								<Typography sx={{mb:1}} variant="subtitle1">{`Upgrade Level: ${getSlotDisplayValue()}`}</Typography>
								<Typography sx={{mb:1}} variant="subtitle1">{`Earnings : ${nodeEarnings?.total_earnings} USDT`}</Typography>
						
						</>						
					}
				</Stack>

			</Card>
		</>

	);
}

export default SearchCard;
