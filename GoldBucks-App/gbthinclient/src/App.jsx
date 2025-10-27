// import '@/assets/css/style.css';
// import '@fontsource/roboto/300.css';
// import '@fontsource/roboto/400.css';
// import '@fontsource/roboto/500.css';
// import '@fontsource/roboto/700.css';
// import '@fontsource/rubik/300.css';
// import '@fontsource/rubik/400.css';
// import '@fontsource/rubik/500.css';
// import '@fontsource/rubik/700.css';

import StoreProvider from '@/store';
import Router from '@/utils/routes/Router';
import MUITheme from '@/utils/theme';
import { Provider as SnackbarProvider } from '@basecomponents/snackbar';
import { DataProvider } from './AppContext';
import { ENV } from './utils/appconfig';


function App() {
	
	console.log('Website is starting in environment: ', ENV);

	return (

		<StoreProvider>
			<MUITheme>
				<SnackbarProvider>
					
					{/* <CustomizationLayout />					 */}

					<DataProvider>
						<Router/>
					</DataProvider>

					
				</SnackbarProvider>
			</MUITheme>
		</StoreProvider>
		
	);
}

export default App;
