

function userSigninRequest (state)  {
    state.loading = true;
    state.error = null;
}

function userSigninSuccess (state, action)  {    
    state.userSD = action.payload;
    state.loading = false;
  }
function userSigninFail (state, action)  {
    state.loading = false;
    state.error = action.payload;
  }

function userLogout (state)  {
    state.loading = false;
    state.userSD = null;
    state.error = null;
}

function userWalletUpdate (state, action)  {
  state.walletInfoSD = action.payload;
}

function userMatrixUpdate (state, action)  {
  state.matrixInfoSD = action.payload;
}

function userFPNodesUpdate (state, action)  {
  state.fpNodesSD = action.payload;
}

function matrixPlanUpdate (state, action)  {
  state.matrixPlanSD = action.payload;
}


export {
  userSigninRequest,userSigninSuccess,userSigninFail,userLogout,
  userWalletUpdate,userMatrixUpdate,matrixPlanUpdate,userFPNodesUpdate
}