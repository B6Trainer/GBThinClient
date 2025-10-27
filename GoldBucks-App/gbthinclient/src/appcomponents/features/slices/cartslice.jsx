import React from 'react'
import {createSlice} from '@reduxjs/toolkit'
//import Cookie from 'js-cookie';

import {
  addToCart,removeFromCart
} from '../reducers/cartreducer';

//const userInfo = Cookie.getJSON('userInfo') || {email:dummy};
const channelCartIState = {};
const initialState = {  
  channelCartSD: channelCartIState ,
};

const reducers =  {
  addToCart,
  removeFromCart,
}

export const cartSlice = createSlice({
    name:'cart',
    initialState: initialState,
    reducers:reducers
})

export const cartActions=cartSlice.actions;
export default cartSlice.reducer;