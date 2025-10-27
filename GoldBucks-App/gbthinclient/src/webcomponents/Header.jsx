import { useEffect } from 'react';
import { Stack } from "@mui/material";
import NavMenu from './NavMenu';
import WebPageResponsiveAppBar from './WebPageResponsiveAppBar';
import navItems from './navItems';
function Header() {
  const stickyHeader='static'
  return (
      <>
          {/* <header id="header">
             <div className="container-fluid">

              <div id="logo" className="pull-left">
                <a href=""><img src="/webcomponents/img/logo-small.png" alt="" title="" /></a>
              </div>
              
              <NavMenu/> 

            </div> 


          </header> */}
          <WebPageResponsiveAppBar navItems={navItems} position={'static'} />
      </>
  );
}

export default Header;
