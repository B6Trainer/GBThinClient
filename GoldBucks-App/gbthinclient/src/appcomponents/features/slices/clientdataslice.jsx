import {createSlice} from '@reduxjs/toolkit'

import {
  updateSelfTradeAccountList,updateWalletList,updateCopyTradeAccountList,
  updateBankAccountList,updateCryptoAccountList
} from '../reducers/clientdatareducer';

const initialdata = {};
const initialState = {  
  walletListSD: initialdata ,
  homeMenuSD: initialdata ,
};

const reducers =  {
  updateSelfTradeAccountList,
  updateWalletList,updateCopyTradeAccountList,
  updateBankAccountList,updateCryptoAccountList
}

export const clientDataSlice = createSlice({
    name:'clientdata',
    initialState: initialState,
    reducers:reducers
})

export const clientDataActions=clientDataSlice.actions;
export default clientDataSlice.reducer;