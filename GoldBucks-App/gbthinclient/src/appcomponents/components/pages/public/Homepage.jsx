import dollar from "@/assets/images/dollar.svg";
import yellowshadow from "@/assets/images/yellowshadow.svg";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import CommunityOverviewPage from "./homepage/CommunityOverviewPage";
import RecentEventsList from "./homepage/RecentEventsList";
import MarqueeBottom from "./homepage/MarqueBottom";
import { Box, Stack } from "@mui/material";
import HPApp from "./homepage2/HPApp";

const Homepage = () => {

    return (
        <>
        

        {/* <Stack
                className="homepage"
				my={5}
				direction={{ xs: 'column', sm: 'column' }}
				spacing={3}
				alignItems="center"
				justifyContent="space-between"
			>

 
            
            <CommunityOverviewPage/>
            <RecentEventsList/>
        
            <MarqueeBottom/>
        </Stack> */}

        <HPApp/>





                            
        
        </>

    )
}

function LandingSection(props) {

    
    const bgcolor =props.bgcolor;
    
      return (
          <>

          <Box
            width="100%"
            height={220}
            bgcolor={bgcolor}
            borderRadius={5}
            display="grid"
            justifyContent="left"
            alignItems="center"
          >


            <LazyLoadImage src={yellowshadow} alt='shadow' className='y-shadow ' />
                                <LazyLoadImage src={dollar} alt='dollar' className='dollar-img' />
                                <div className='t-absolute'>
                                    <p className='p-text-1'>TRUST IN GOD'S CURRENCY</p>
                                    <h1 className='h-text-1'>YOUR OWN GOLD MINE</h1>
                                    <div className='home-btn'>
                                        {/* <button className='btn-explore'>WELCOME</button> */}
                                        <button className='btn-join'>WELCOME</button>
                                    </div>
                                </div>
            

                        <section className="home-section-1">
                        <h1 className='h-text-1'>COMMUNITY OVERVIEW</h1>


                        </section>

                        <section className="home-section-1">
                        <h1 className='h-text-1'>Recent Events</h1>

                        </section>

                        <section className="home-section-1">
                        <p className='p-text-1'>DISCOVER PRODUCTS</p>
                        <h1 className='h-text-1'>OUR ECOSYSTEM</h1>

                        </section>




          </Box>
  


          </>
      );
  }

export default Homepage
