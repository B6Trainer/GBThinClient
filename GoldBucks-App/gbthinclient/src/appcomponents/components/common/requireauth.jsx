import { useLocation, Navigate, Outlet } from "react-router-dom";
import {useSelector} from 'react-redux'
import {URI_UNAUTHORIZED,URI_LOGIN} from '../api/URL.jsx'

const RequireAuth = ({ allowedRoles }) => {

   const location = useLocation();

    return (       
       <>
            {(() => {
                
                var roles =localStorage.getItem('roles');//Need to work on to remove fetching from local storage

                const userInfo = useSelector(state => state.userReducer.userSD); 
                // if(!userInfo?.email){
                //     return <Navigate to={URI_LOGIN} state={{ from: location }} replace />;
                // }

                var rolesArray =(userInfo?.roles)?userInfo.roles:((roles!=null)?roles.split(','):null);

                if (rolesArray !=null && rolesArray.some(role => allowedRoles.includes(role))) {
                return <Outlet />;
                } else if (Array.isArray(rolesArray)) {                
                    return <Navigate to={URI_UNAUTHORIZED} state={{ from: location }} replace />;   
                } else {
                    return <Navigate to={URI_LOGIN} state={{ from: location }} replace />;
                }

            })()}
        </>
    );
}

export default RequireAuth;
