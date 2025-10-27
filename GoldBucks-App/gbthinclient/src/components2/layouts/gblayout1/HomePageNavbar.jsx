import { AppBar, Box, Container } from '@mui/material'
import HomePageResponsiveAppBar from './HomePageResponsiveAppBar'

const compName='HomePageNavbar';
const HomePageNavbar = ({ navItems, position = 'sticky' }) => {
  return (
    <>
          {/* {console.log(compName+': Rendering  : ',navItems)} */}
        <AppBar position={position} elevation={26} sx={{ borderLeft: 0, borderRight: 0, }}>
              <HomePageResponsiveAppBar navItems={navItems} />
        </AppBar>
    </>

  )
}



export default HomePageNavbar
