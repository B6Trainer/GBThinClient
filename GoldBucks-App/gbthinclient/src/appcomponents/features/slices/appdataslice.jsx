import {createSlice} from '@reduxjs/toolkit'

import {
  updateDashboardMenu,updateWalletDefList,updateSMList,
  updateGSList,updateAppList,updateChainList,matrixPlanUpdate,
  matrixStatsUpdate,updatePFContentList
} from '../reducers/appdatareducer';

const initialdata = {};
const initialState = {  
  walletDefListSD: initialdata ,
  homeMenuSD: initialdata ,
  socialMediaListSD: initialdata ,
  generalSettingListSD: initialdata ,
  appSettingListSD: initialdata ,
  chainSettingListSD: initialdata ,
  matrixStatsSD: initialdata ,
  pfContentListSD: initialdata ,
};

const reducers =  {
  updateDashboardMenu,
  updateWalletDefList,  
  updateSMList,
  updateGSList,
  updateAppList,
  updateChainList,
  matrixPlanUpdate,
  matrixStatsUpdate,
  updatePFContentList
}

export const appDataSlice = createSlice({
    name:'appdata',
    initialState: initialState,
    reducers:reducers
})

export const appDataActions=appDataSlice.actions;
export default appDataSlice.reducer;