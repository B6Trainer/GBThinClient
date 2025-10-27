import { useEffect } from 'react';
//import "./nicepage.css";
//import "./index.css"
import { Stack } from "@mui/material";
import ButtonSection from './components/homesections/buttonsection';
import CommunityRewardsSection from './components/homesections/communityrewards';
import CommunityStats from './components/homesections/communitystats';
import ContactUsSection from './components/homesections/contactus';
import NewEcoSystem from './components/homesections/newecosystem';
import TopCarousel from './components/homesections/topcarousel';

function HomePageIndex() {


  useEffect(() => {
    const script1 = document.createElement('script');
    script1.src = "./jquery.js";
    script1.defer = true;
    document.body.appendChild(script1);

    // const script2 = document.createElement('script');
    // script2.src = "./nicepage.js";
    // script2.defer = true;
    // document.body.appendChild(script2);

    return () => {
      document.body.removeChild(script1);
      //document.body.removeChild(script2);
    };
  }, []);

  
  return (

    <Stack >
      

      <ButtonSection/>
      <TopCarousel/>
      {/* <Topsection/> */}
      {/* <EcoSystemSection/> */}
      <NewEcoSystem/>
      <CommunityRewardsSection/>
      <CommunityStats/>
      <ContactUsSection/>
      
      {/* <AppBar position={'fixed'} elevation={26} sx={{ borderLeft: 0, borderRight: 0, }}>
        <Navbar/>
      </AppBar> */}
      
      {/* <Homepage/>
     
      

      <MarqueeBottom/> */}


    </Stack>
  );
}

export default HomePageIndex;
