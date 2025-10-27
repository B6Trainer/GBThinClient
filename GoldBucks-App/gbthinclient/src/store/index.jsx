import { configureStore } from '@reduxjs/toolkit';
import { Provider as ReduxProvider, useSelector, useDispatch } from 'react-redux';
import themeReducer from './theme';
import userReducer from '@apphome/features/slices/userslice.jsx'
import cartReducer from '@apphome/features/slices/cartslice.jsx'
import menuReducer from '@apphome/features/slices/menuslice.jsx'
import appdataReducer from '@apphome/features/slices/appdataslice.jsx'
import clientdataReducer from '@apphome/features/slices/clientdataslice.jsx'


const store = configureStore({
	devTools: process.env.NODE_ENV !== 'production',
	reducer: { 
		theme: themeReducer ,
		userReducer: userReducer,
        cartReducer: cartReducer,
        menuReducer: menuReducer,
        appdataReducer: appdataReducer,
        clientdataReducer: clientdataReducer
	
	},
});

function Provider({ children }) {
	return <ReduxProvider store={store}>{children}</ReduxProvider>;
}

export { useSelector, useDispatch };
export default Provider;
