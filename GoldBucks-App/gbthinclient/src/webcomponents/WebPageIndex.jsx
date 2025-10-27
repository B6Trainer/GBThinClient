import { Box, Container, Fab, Stack } from "@mui/material";
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import 'bootstrap-icons/font/bootstrap-icons.css';
import "./css/style.css";


import GBMinimalLoader from '@/appcomponents/components/base/gbminimalloader';

import WidthPageTransition from "@/utils/hocs/widthPageTransition";
import withScrollTopFabButton from '@hocs/withScrollTopFabButton';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import ChatSupport from "./ChatSupport";
import "./lib/animate/animate.min.css";
import "./lib/bootstrap/css/bootstrap.min.css";
import "./lib/font-awesome/css/font-awesome.min.css";
import "./lib/ionicons/css/ionicons.min.css";
import "./lib/lightbox/css/lightbox.min.css";
import "./lib/owlcarousel/assets/owl.carousel.min.css";
import Marquee from "./Marquee";
import navItems from './navItems';
import SlimFooter from "./SlimFooter";
import SocialOverlay from "./socialoverlay";
import WebPageResponsiveAppBar from "./WebPageResponsiveAppBar";

function WebPageIndex({ container = 'lg', pb = true }) {

  const location = useLocation();

  useEffect(() => {
    const scripts = [

      { src: '/webcomponents/lib/jquery/jquery.min.js', id: 'jquery' }, // jQuery
      { src: '/webcomponents/lib/counterup/counterup.min.js', id: 'counterup' }, // CounterUp
      { src: '/webcomponents/lib/waypoints/waypoints.min.js', id: 'waypoints' },
      { src: '/webcomponents/lib/bootstrap/js/bootstrap.bundle.min.js', id: 'bootstrapbundle' },
      { src: '/webcomponents/lib/bootstrap/js/bootstrap.min.js', id: 'bootstrap' },
      { src: '/webcomponents/lib/easing/easing.min.js', id: 'easing' },

      { src: '/webcomponents/lib/lightbox/js/lightbox.min.js', id: 'lightbox' },
      { src: '/webcomponents/lib/superfish/hoverIntent.js', id: 'hoverintent' },
      { src: '/webcomponents/lib/superfish/superfish.min.js', id: 'superfishmin' },
      { src: '/webcomponents/lib/superfish/superfish.js', id: 'superfish' },
      { src: '/webcomponents/lib/touchSwipe/jquery.touchSwipe.min.js', id: 'touchswipe' },

      { src: '/webcomponents/lib/wow/wow.min.js', id: 'wow' }, // WOW.js
      { src: '/webcomponents/lib/owlcarousel/owl.carousel.min.js', id: 'owl' }, // Owl Carousel
      { src: '/webcomponents/lib/isotope/isotope.pkgd.min.js', id: 'isotope' }, // Isotope

      { src: '/webcomponents/contactform/contactform.js', id: 'contactform' },

      { src: '/webcomponents/js/main.js', id: 'main' }, // Main.js
    ];
  
    let appendedScripts = [];
  
    const loadScript = (src, id, callback) => {
      const script = document.createElement('script');
      script.src = src;
      script.defer = true;
      script.id = id;
  
      script.onload = callback;
      document.body.appendChild(script);
      appendedScripts.push(script);
    };
  
    // Chain script loading
    const loadDependencies = () => {
      let i = 0;
  
      const next = () => {
        if (i < scripts.length) {
          loadScript(scripts[i].src, scripts[i].id, next);
          i++;
        }
      };
  
      next();
    };
  
    loadDependencies();
  
    return () => {
      // Cleanup all appended scripts
      appendedScripts.forEach((script) => document.body.removeChild(script));
    };
  }, []);
  
  return (
      <>

        <Stack >
        

            <Box display="flex" minHeight="100vh" flexDirection="column">

              <WPHeader />
              <SocialOverlay/>
              <Container
                maxWidth={container}
                component="main"
                sx={{
                  flex: '1 0 auto',
                  ...(pb && {
                    pb: 5,
                  }),
                }}
              >
              <WidthPageTransition location={location.key}>
								<Outlet />
							</WidthPageTransition>
              
              </Container>
              {withScrollTopFabButton(FabButton)}
              <ChatSupport/>
              <SlimFooter />
            </Box>

          <Marquee/>
        </Stack>
      </>

  );
}

function WPHeader() {
	
	return (
		<>			
			<GBMinimalLoader/>
      
      <WebPageResponsiveAppBar navItems={navItems} position={'sticky'} />
		</>
	);
}

function FabButton() {
	return (
		<Fab size="small" aria-label="scroll back to top" color="secondary">
			<KeyboardArrowUpIcon />
		</Fab>
	);
}

export default WebPageIndex;
