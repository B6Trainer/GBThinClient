import { useState } from 'react';
import { useSelector } from 'react-redux';


import { constructTxnLink, maskWalletAddress } from '../../web3/web3util';
import { matrixPaymentStatus_DDOptions } from './matrixconfig';

import CardHeader from '@basecomponents/cardHeader';
import DataTable from '@basecomponents/dataTable';
import { Alert } from '@mui/material';
import Card from '@mui/material/Card';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

const compName='PaymentsList';
const PaymentsList = (props) => {
  const userInfo = useSelector(state => state.userReducer.userSD)
  const email=userInfo?.email;
  const pageName="Payments List"
  const listName="List of payments"

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const clearMessage = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };
  

  const displayList = (props.paymentsList && props.paymentsList.length > 0)?props.paymentsList:{};
  const fetchStatus = (props.paymentsList  && props.paymentsList.length > 0)?true:false;

  const closeModal = (updated) => {
    
    clearMessage();

  };

  const openModal = async (selectedItem) => {
    
    //setSelectedItem(selectedItem);       
    //setDisplayModel(true);
    
  }


  return (
    <>
        {console.log(compName+': Rendering.. '+fetchStatus,displayList)}

        {
          (fetchStatus)?(
            <>
                <DataTableSection tableName={pageName} 
                        tableDescription={listName}
                        dataList={displayList} />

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
    id: 'req_id',
    numeric: false,
    disablePadding: false,
    label: 'Request Id',
  },
  {
    id: 'status',
    numeric: false,
    disablePadding: false,
    label: 'Status',
  },
  {
    id: 'createdDate',
    numeric: false,
    disablePadding: false,
    label: 'Date and Time',
  },
  {
    id: 'node_id',
    numeric: false,
    disablePadding: false,
    label: 'Beneficiary Node Id',
  },
  {
    id: 'txn_hash',
    numeric: false,
    disablePadding: false,
    label: 'TXN Hash',
  },
  {
    id: 'amount',
    numeric: false,
    disablePadding: false,
    label: 'Amount',
  },
  {
    id: 'txn_type',
    numeric: false,
    disablePadding: false,
    label: 'TXN Type',
  }
];  


function DataTableSection({ tableName,tableDescription, dataList, props }) {
  return (
    <Card className='background-glossy'  component="section" type="section">
      <CardHeader
        title={`${tableName}`}
        subtitle={`${tableDescription}`}
      >
      </CardHeader>
      {
        (dataList.length>0)?(
          <>
                <DataTable
                  {...props}
                  headCells={getHeadCells}
                  rows={dataList}
                  emptyRowsHeight={{ default: 66.8, dense: 46.8 }}
                  render={(row) => (
                    <TableRow hover tabIndex={-1} key={row.id}>
                      <TableCell>{row.id}</TableCell>
                      <TableCell>
                          {matrixPaymentStatus_DDOptions.find(option => option.code === row?.status)?.displayValue}
                      </TableCell>
                      <TableCell>{row.createdDate}</TableCell>
                      <TableCell>{row.node_id}</TableCell>                      
                      <TableCell><a dangerouslySetInnerHTML={{ __html: constructTxnLink(row.txn_hash) }}/> </TableCell>
                      <TableCell>{row.amount.toLocaleString()}</TableCell>
                      <TableCell>{row.txn_type}</TableCell>            
                      
                    </TableRow>

        )}
      />
          </>
        ):(
          <>
              <Alert severity="info">		
                {/* ["error","info","success","warning"]*/}
                    No data available to be displayed
              </Alert>  
          </>
        )

      }



    </Card>
  );
}

export default PaymentsList;
