import { Container, Stack } from "@mui/material";
import { useEffect } from 'react';
//import "../../index.css";
//import "../../nicepage.css";

import RecentComEventsList from './RecentComEventsList';
import PageHeader from "@/components2/pageHeader";
import GBPlanStats from "./GBPlanStats";

function CommunityPageIndex({ container = 'lg', pb = true }) {


  // useEffect(() => {
  //   const script1 = document.createElement('script');
  //   script1.src = "../../jquery.js";
  //   script1.defer = true;
  //   document.body.appendChild(script1);

  //   const script2 = document.createElement('script');
  //   script2.src = "../../nicepage.js";
  //   script2.defer = true;
  //   document.body.appendChild(script2);

  //   return () => {
  //     document.body.removeChild(script1);
  //     document.body.removeChild(script2);
  //   };
  // }, []);

  
  return (

    <>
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
{/* 
        <PageHeader title="Community Overview">
        </PageHeader> */}
        <header className="section-header">
              <h3>Recent Community Events</h3>
            </header>

            <Stack spacing={5} >


                  <RecentComEventsList/>

                  {/* <GBPlanStats/> */}
                  

            </Stack>


					</Container>
    
    
    </>

  );
}

export default CommunityPageIndex;
