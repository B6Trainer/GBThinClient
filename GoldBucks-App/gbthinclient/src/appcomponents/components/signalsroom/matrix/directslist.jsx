import { useState } from 'react';
import { useSelector } from 'react-redux';

import ActivateNodeModal from '@appcomponents/pages/activatenodemodal';
import { maskWalletAddress, validateWalletAddress } from '../../web3/web3util';
import { matrixNodeStatus_DDOptions, matrixTopUpLevel_DDOptions, matrixTopUpLevel_DDOptions2 } from './matrixconfig';

import CardHeader from '@basecomponents/cardHeader';
import DataTable from '@basecomponents/dataTable';
import { Alert, TextField } from '@mui/material';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ClearIcon from '@mui/icons-material/Clear';
import DoneIcon from '@mui/icons-material/Done';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { IconButton } from '@mui/material';
import MatrixAPI from '../../api/matrixapi';
import ToastDisplay from '../../common/toastdisplay';
import { ERROR_TOAST, SUCCESS_TOAST } from '../../utils/constants';
import { SUCCESS_CODE } from '../../utils/errorcodes';
import { copyToClipboard2 } from '../../utils/util';



const compName='DirectsList';
const DirectsList = (props) => {
  
  const [toggleMessage, setToggleMessage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [variant, setVariant] = useState('');

 
  const displayToastMessage = (variant, message) => {

	if(variant == null){
		setToastMessage('');
		setVariant(null);
	}else{
		setVariant(variant);
		setToastMessage(message);
	}

    setToggleMessage(!toggleMessage);
  };


  const displayList = (props.displayList && props.displayList.length > 0)?props.displayList:{};
  const fetchStatus = (props.displayList && props.displayList.length > 0)?true:false;
  
  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,displayList)}
        {/* <CountrySelect OnOptionSelect={onOptionSelect} OnInputChange={onInputChange} DefaultValue={'IN'}/>
        <InputDrawDown id={'Test id'} DrawDownList={generalStatus_DDOptions} OnOptionSelect={onOptionSelect} OnInputChange={onInputChange} /> */}
        <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>

        {
          (fetchStatus)?(
            <>
                <DataTableSection tableName={'Direct List'} tableDescription={'List of Directs'}
                                  dataList={displayList} displayToastMessage={displayToastMessage}/>

            </>
          ):(
            <>
                <Alert severity="info">		
                  {/* ["error","info","success","warning"]*/}
                      No records available to be displayed
                </Alert>  
            </>
          )
      }
       


    </>
  );
}

    const getHeadCells = [
      {
        id: 'direct_node_id',
        numeric: false,
        disablePadding: false,
        label: 'Direct Node Id',
      },
      // {
      //   id: 'node_wallet_address',
      //   numeric: false,
      //   disablePadding: false,
      //   label: 'Node Wallet Address',
      // },
      ,
      {
        id: 'topup_level',
        numeric: false,
        disablePadding: false,
        label: 'TopUp Level',
      },
      {
        id: 'name',
        numeric: false,
        disablePadding: false,
        label: 'Node Name',
      }
      // {
      //   id: 'status',
      //   numeric: false,
      //   disablePadding: false,
      //   label: 'Status',
      // },
    ];  


    function DataTableSection({ tableName,tableDescription, dataList,displayToastMessage, props }) {

      //const displayToastMessage = props.displayToastMessage;
      const [selectedItem, setSelectedItem] = useState(null);
      const [displayModel, setDisplayModel] = useState(false);
      
      const closeModal = (updated) => {        
        setDisplayModel(false);        
        setSelectedItem(null);      
      };
    
      const openModal = async (selectedItem) => {        
        setSelectedItem(selectedItem);       
        setDisplayModel(true);        
      }


      return (

        <>
        
        <Card className='background-glossy' component="section" type="section">
          <CardHeader
            title={`${tableName}`}
            subtitle={`${tableDescription}`}>

          </CardHeader>
          <DataTable
            {...props}
            headCells={getHeadCells}
            rows={dataList}
            emptyRowsHeight={{ default: 66.8, dense: 46.8 }}
            render={(row) => (
              <TableRow hover tabIndex={-1} key={row.id}>
                {/* <TableCell onClick={() => openModal(row.id)} >           
                  <Stack direction="row">
                    <IconButton size="small" title='Refresh'>
                        <VisibilityIcon fontSize='small' color="info"/>
                        <Typography ml={1} textAlign="center" color='primary' variant="body2">{ row.node_id}</Typography>
                    </IconButton>                    
                  </Stack>  
                </TableCell> */}
                
                <TableCell align="left">{row?.node_id}</TableCell>

                {/* <TableCell align="left"><WalletAddress row={row} displayToastMessage={displayToastMessage}/></TableCell> */}


                <TableCell align="left">                  
                    {matrixTopUpLevel_DDOptions2.find(option => 
                          option.code === row.topup_level)?.displayValue}                
                </TableCell>
                <TableCell align="left">{row?.name}</TableCell>
                
              </TableRow>
            )}
          />
        </Card>
        

        {displayModel && <ActivateNodeModal closeFunction={closeModal}                                       
                                              selectedItem={selectedItem}         
                                      />}
        </>

      );
    }


    
function WalletAddress(props) {

  const userInfo = useSelector(state => state.userReducer.userSD)  
  const {updateNode} = MatrixAPI();

  const displayToastMessage = props.displayToastMessage;
  const row =props.row;  
  const isPending=(row?.status == 'P')?true:false;

  const [formData, setFormData] = useState(row);
  const saveFormData = ( name, value) => {
    console.log(`${compName}: Saving Formdata -- Name:'${name}' Value:'${value}' `);
    setFormData((prevSelItem) => ({
    ...prevSelItem,[name]: value,
    })); 
  };



  const [editWallet, setEditWallet] = useState(false);    

  const handleFieldChange = (e) => {
    const { name, value } = e.target;    
    saveFormData(name,value)        
  };

  const updateWallet = async () => {
    var updateSuccess=updateNodeWallet();
    if(editWallet !== updateSuccess){
           setEditWallet(false);
    }
  }

  const updateNodeWallet = async () => {
    
    if(!formData.node_wallet_address || formData?.node_wallet_address == null || formData.node_wallet_address == ''){      
      displayToastMessage(ERROR_TOAST,"Please enter a Node Wallet address");
      return false;
	  }
  
    var check = validateWalletAddress(formData.node_wallet_address)
    if(check != null){
      displayToastMessage(ERROR_TOAST,"Please enter a valid Node Wallet address");
      return false;
    }

    const requestBody = {
      email: userInfo?.email,                                                  
      node: formData,
      update_type:'WU'

    };
      
    return await sendUpdate( requestBody);      

  };

  const sendUpdate = async (requestBody) => {

    const responsedata = await updateNode( requestBody);
    
    if( responsedata.responseCode === SUCCESS_CODE){          
      console.log(compName+": Request succesful.",responsedata);  
      displayToastMessage(SUCCESS_TOAST,"Success! "+responsedata.responseMessage);
      return true;
    }else{
      console.error("Node update Request failed: " + responsedata.responseMessage);
      displayToastMessage(ERROR_TOAST,"Failed to update the Node "+responsedata.responseMessage);
      return false;
    }

  };

	return (
		<>
    			{
				(isPending)?
				(<>

          {
						(editWallet)?
						(<>

								<Stack direction="row" alignItems="center" justifyContent="space-between">
								<TextField  label="Node Wallet Address"
									size='small'
									onChange={handleFieldChange}
									value={formData?.node_wallet_address}
									name='node_wallet_address' variant="outlined" fullWidth helperText="Enter the joiner's wallet address"
									InputProps={{
										
										inputProps: {
										autoComplete: 'off',
										maxLength: 50, 
										},
									}}
								/>

								<IconButton size="small" title='Save Node Wallet Address' onClick={() => updateWallet()}>
									<DoneIcon fontSize='small' color="success"/>							
								</IconButton>

								<IconButton size="small" title='Cancel' onClick={() => setEditWallet(false)}>
									<ClearIcon fontSize='small' color="warning"/>							
								</IconButton>  
								</Stack>
						</>)
						:
						(<>
							<IconButton size="small" title='Node Wallet Address' onClick={() => setEditWallet(true)}>
									<AccountBalanceWalletIcon fontSize='small' color="info"/>					
									<Typography textAlign="center" variant="h5" component="h6">
										{maskWalletAddress(formData.node_wallet_address)} 				
									</Typography>
							</IconButton>  
						</>)
					}
				</>)
				:
				(<>
					<IconButton size="small" title='Node Wallet Address' onClick={() => copyToClipboard2(formData.node_wallet_address)}>
							<AccountBalanceWalletIcon fontSize='small' color="info"/>					
							<Typography textAlign="center" variant="h5" component="h6">
								{maskWalletAddress(formData.node_wallet_address)} 				
							</Typography>
					</IconButton>  
				</>)
			}
    
    </>
	);
}

export default DirectsList;
