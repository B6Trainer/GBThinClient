
function updateDashboardMenu (state, action)  {    
    state.dashboardMenuSD = action.payload;    
}

function updateWalletDefList (state, action)  {    
  state.walletDefListSD = action.payload;    
}

function updateSMList (state, action)  {    
  state.socialMediaListSD = action.payload;    
}

function updateGSList (state, action)  {    
  state.generalSettingListSD = action.payload;    
}

function updatePFContentList (state, action)  {    
  state.pfContentListSD = action.payload;    
}

function updateAppList (state, action)  {    
  state.appSettingListSD = action.payload;    
}
function updateChainList (state, action)  {    
  state.chainSettingListSD = action.payload;    
}
function matrixPlanUpdate (state, action)  {
  state.matrixPlanSD = action.payload;
}

function matrixStatsUpdate (state, action)  {
  state.matrixStatsSD = action.payload;
}

export {
  updateDashboardMenu,updateWalletDefList,matrixPlanUpdate,
  updateSMList,updateGSList,updateAppList,updateChainList,
  matrixStatsUpdate,updatePFContentList
}