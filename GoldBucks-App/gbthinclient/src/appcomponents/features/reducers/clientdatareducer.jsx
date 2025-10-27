
function updateSelfTradeAccountList (state, action)  {    
    state.selfTradeAccountListSD = action.payload;    
}

function updateCopyTradeAccountList (state, action)  {    
  state.copyTradeAccountListSD = action.payload;    
}

function updateWalletList (state, action)  {    
  state.walletListSD = action.payload;    
}

function updateBankAccountList (state, action)  {    
  state.bankAccountListSD = action.payload;    
}

function updateCryptoAccountList (state, action)  {    
  state.cryptoAccountListSD = action.payload;    
}


export {
  updateSelfTradeAccountList,updateWalletList,
  updateCopyTradeAccountList,updateBankAccountList,
  updateCryptoAccountList
}