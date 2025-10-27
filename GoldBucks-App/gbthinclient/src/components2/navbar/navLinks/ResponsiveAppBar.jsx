import * as React from "react";
import { useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";

import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Popover from "@mui/material/Popover";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";


import logo from '@/assets/images/logo/png/gb-logo-color.png';
import LoggedUser from "@/components2/mainHeader/loggedUser";
import SupportMenu from "@/components2/mainHeader/supportmenu";


const compName='ResponsiveAppBar';
function ResponsiveAppBar(props) {

  const userInfo = useSelector(state => state.userReducer.userSD);
  var rolesArray =(userInfo?.roles)?userInfo.roles:[];

  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [anchorElSubMenu, setAnchorElSubMenu] = React.useState(null);
  const [currentSubMenu, setCurrentSubMenu] = React.useState([]);
  const navigate = useNavigate();

  //const pages=props.navItems;
  const minWidth = '100%'
  //console.log(compName+': Original Pages : ',props?.navItems , rolesArray)

  let filteredPages = [];
  if (rolesArray && rolesArray.length >= 1) {
    filteredPages = props?.navItems?.map((item) => {
      const { title, type, Icon, id, menuMinWidth, menuChildren, href, access } = item;
      if (access && access.length >= 1) {
        const allowAccess = rolesArray.some((value) => access.includes(value));
        if (allowAccess) {
          return item;
        }
      }
      return null; // Return null if access is not allowed
    }).filter(item => item !== null); // Filter out null values
  }
  
  const pages = filteredPages;

    //console.log(compName+': Pages : ',pages)

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleOpenSubMenu = (event, subMenu) => {
    setAnchorElSubMenu(event.currentTarget);
    setCurrentSubMenu(subMenu);
  };

  const handleCloseNavMenu = (path) => {
    setAnchorElNav(null);
    setAnchorElSubMenu(null);
    if (path) {
      navigate(path);
    }
  };

  const handleCloseUserMenu = (path) => {
    setAnchorElUser(null);
    if (path) {
      navigate(path);
    }
  };

  return (

    <>
    {/* {console.log(compName+': Rendering.. ',pages)} */}
    <AppBar position="static" sx={{ backgroundColor: 'background.default'}}>
      <Container maxWidth="xl" >
        <Toolbar disableGutters>
          
          <Box
                className="logoanimate"
                component="img"
                width={{
                    xs: 100,
                    sm: 150,
                }}
                src={logo}
                alt="logo"
            />


        {/* Mobile Menu */}
          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="text.tertiary"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left"
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "left"
              }}
              open={Boolean(anchorElNav)}
              onClose={() => handleCloseNavMenu()}
              sx={{
                display: { xs: "block", md: "none" }
              }}
            >
              {pages?.map((page) => (
                <div key={page.title}>
                  <MenuItem onClick={page?.menuChildren ? (e) => handleOpenSubMenu(e, page?.menuChildren) : () => handleCloseNavMenu(page.href)}>
                    <Typography textAlign="center">{page.title}</Typography>
                  </MenuItem>
                  {page.menuChildren && (
                    <Popover
                      id="submenu-appbar"
                      anchorEl={anchorElSubMenu}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "left"
                      }}
                      transformOrigin={{
                        vertical: "top",
                        horizontal: "left"
                      }}
                      open={Boolean(anchorElSubMenu) && currentSubMenu === page.menuChildren}
                      onClose={() => setAnchorElSubMenu(null)}
                      disableRestoreFocus
                    >
                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        {page.menuChildren.map((subMenuItem) => (
                          <MenuItem key={subMenuItem.title} onClick={() => handleCloseNavMenu(subMenuItem.href)}>
                            <Typography textAlign="center">{subMenuItem.title}</Typography>
                          </MenuItem>
                        ))}
                      </Box>
                    </Popover>
                  )}
                </div>
              ))}
            </Menu>
          </Box>

        {/* Desktop Menu */}
          <Box sx={{ flexGrow: 1,gap:2, padding:1, display: { xs: "none", md: "flex"} }}>
            {pages?.map((page) => (
              <div key={page.title}>

                {/* <ListItemIcon>
                    <{page?.Icon} />
                </ListItemIcon> */}

                <Button
                  onClick={page.menuChildren ? (e) => handleOpenSubMenu(e, page.menuChildren) : () => handleCloseNavMenu(page.href)}
                  sx={{ my: 2,  display: "block" }}
                >
                  {page.title}
                </Button>
                {page.menuChildren && (
                  <Popover
                    id="submenu-appbar"
                    placement="bottom-start"
                    anchorEl={anchorElSubMenu}
                    anchorOrigin={{
                      vertical: "bottom",
                      horizontal: "left"
                    }}
                    transformOrigin={{
                      vertical: "top",
                      horizontal: "left"
                    }}
                    sx={{
                        zIndex: 9999,
                        minWidth,                        
                    }}
                    
                    
                    open={Boolean(anchorElSubMenu) && currentSubMenu === page.menuChildren}
                    onClose={() => setAnchorElSubMenu(null)}
                    disableRestoreFocus
                  >
                    <Box sx={{ display: 'flex', color: 'primary.contrastText',flexDirection: 'column'}}>
                      {page.menuChildren.map((subMenuItem) => (
                        <MenuItem key={subMenuItem.title} onClick={() => handleCloseNavMenu(subMenuItem.href)}>
                          <Typography textAlign="center">{subMenuItem.title}</Typography>
                        </MenuItem>
                      ))}
                    </Box>
                  </Popover>
                )}
              </div>
            ))}
          </Box>

          <Box sx={{ flexGrow: 0 }}>
            <SupportMenu />
          </Box>

          <Box sx={{ flexGrow: 0 }}>
            <LoggedUser />
          </Box>

          {/* <Box sx={{ flexGrow: 0 }}>
            <MetaMask />
          </Box> */}

        </Toolbar>
      </Container>
    </AppBar>
    </>
  );
}

export default ResponsiveAppBar;
