import {configureStore} from '@reduxjs/toolkit'
import userReducer from '@apphome/features/slices/userslice.jsx'
import cartReducer from '@apphome/features/slices/cartslice.jsx'
import menuReducer from '@apphome/features/slices/menuslice.jsx'
import appdataReducer from '@apphome/features/slices/appdataslice.jsx'
import clientdataReducer from '@apphome/features/slices/clientdataslice.jsx'


const store= configureStore({
    reducer:{
        userReducer: userReducer,
        cartReducer: cartReducer,
        menuReducer: menuReducer,
        appdataReducer: appdataReducer,
        clientdataReducer: clientdataReducer
    }
  })

export default store;