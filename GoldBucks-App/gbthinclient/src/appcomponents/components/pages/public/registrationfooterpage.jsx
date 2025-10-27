import { Link as RouterLink, useNavigate } from 'react-router-dom';

// MUI

import Stack from '@mui/material/Stack';
// Icons

import { Link } from '@mui/material';
import { URI_HOME, URI_LOGIN } from '@appcomponents/api/URL.jsx';



const compName='RegistrationFooterPage';
function RegistrationFooterPage() {

  const navigate = useNavigate();

  const gotoLink = async (uri) => {

		setTimeout(() => {
			navigate(uri);
		}, 100);

	}


	return (
      <>
        <Stack direction="row" justifyContent='center' padding={1} spacing={2}>

          <Link textAlign="center" 
            variant="body2" component={RouterLink}color="primary.main"					
            onClick={(e) => gotoLink(URI_HOME)}
          >
            Homepage
          </Link>

          <Link textAlign="center" 
            variant="body2" component={RouterLink}color="primary.main"					
            onClick={(e) => gotoLink(URI_LOGIN)}
          >
            Login
          </Link>


        </Stack>
      </>
	);
}

export default RegistrationFooterPage;
