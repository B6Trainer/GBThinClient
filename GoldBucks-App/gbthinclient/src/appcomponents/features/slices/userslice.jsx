import React from 'react'
import {createSlice} from '@reduxjs/toolkit'


import {
  userSigninRequest,userSigninSuccess,userLogout,userSigninFail,
  userWalletUpdate,userMatrixUpdate,matrixPlanUpdate,userFPNodesUpdate
} from '../reducers/userreducers';



const userInitialState = {};
const initialState = {  
  userSD: userInitialState ,
};

const reducers =  {
  userSigninRequest,
  userSigninSuccess,
  userSigninFail,
  userLogout,
  userWalletUpdate,
  userMatrixUpdate,
  matrixPlanUpdate,
  userFPNodesUpdate,
}

export const userSlice = createSlice({
    name:'user',
    initialState: initialState,
    reducers:reducers
})

export const userActions=userSlice.actions;
export default userSlice.reducer;