import { Stack } from "@mui/material";
import { useState } from 'react';
import "./css/style.css";

import 'bootstrap-icons/font/bootstrap-icons.css';


import AboutUs from './AboutUs';
import ContactUs from './ContactUs';
import Features from './Features';
import Footer from './Footer';
import IntroCarousal from './IntroCarousal';
import LeadersTestimonial from './LeadersTestimonial';
import Services from './Services';
import HomeImageModal from './homepage/HomeImageModal';
import "./lib/animate/animate.min.css";
import "./lib/bootstrap/css/bootstrap.min.css";
import "./lib/font-awesome/css/font-awesome.min.css";
import "./lib/ionicons/css/ionicons.min.css";
import "./lib/lightbox/css/lightbox.min.css";
import "./lib/owlcarousel/assets/owl.carousel.min.css";


function WebPageHome() {
  
  const [showModal, setShowModal] = useState(true);
  
  return (
      <>

        {showModal && <HomeImageModal onClose={() => setShowModal(false)} />}
        <Stack >
        
            
            <IntroCarousal/>
            <main id="main">
              <Features/>
              <AboutUs/>
              <Services/>
              {/* <Facts/> */}
              <LeadersTestimonial/>
              {/* <Testimonials/> */}
              {/* <Team/> */}
              <ContactUs/>

              <Footer/>
            </main>

        </Stack>
      </>

  );
}



export default WebPageHome;
