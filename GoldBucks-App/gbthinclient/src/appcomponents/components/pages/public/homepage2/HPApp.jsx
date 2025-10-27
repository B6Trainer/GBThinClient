import "./assets/css/style.css"
import Navbar from "./assets/layout/Navbar";
import Homepage from "./components/Homepage";
import Footer from "./assets/layout/Footer";
import { AppBar, Card, Stack } from "@mui/material";
import MarqueeBottom from "../homepage/MarqueBottom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

function HPApp() {
  const position = 'st'
  return (

    <Stack >
      
      <AppBar position={'fixed'} elevation={26} sx={{ borderLeft: 0, borderRight: 0, }}>
        <Navbar/>
      </AppBar>
      
      <Homepage/>
      {/* <Footer/> */}
      

      <MarqueeBottom/>


    </Stack>
  );
}

export default HPApp;
