import { Card, Grid, Stack, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import SectionHeader from './sectionheader';

const compName='CommunityStats: '
const CommunityStats = () => {

  const matrixStats=useSelector(state => state.appdataReducer.matrixStatsSD);

  const [userstats, setUserstats] = useState({ });

  const fetchData = async () => {
    const planuserstats=matrixStats?.user_stats;
    setUserstats(planuserstats);
  }

  useEffect(() => {    
    
    console.log(compName+": Use effect[matrixStats] initialising");    
    fetchData();

  }, [matrixStats]);


  const headerTitle='Community Stats'
  const subTitle=`Join hands with GOLD BUCKS community. Specially curated for Gold lovers and unlock 
                    an unique opportunity to tap into a rapidly growing market with immense potential.`

    return (
     <>

      <SectionHeader title={headerTitle} subtitle={subTitle} />
        <Grid container spacing={2}   mb={5}>
          <Grid item xs={6} sm={6} md={3}>
                <Stats title={`Total Member`} count={userstats?.total_count}/>
          </Grid>
          <Grid item xs={6} sm={6} md={3}>
                <Stats title={`Last 24hrs Joiners`} count={userstats?.last_24hrs_count}/>
          </Grid>
          <Grid item xs={6} sm={6} md={3}>
                <Stats title={`Monthly Joiners`} count={userstats?.current_month_count}/>  
          </Grid>
          <Grid item xs={6} sm={6} md={3}>
                <Stats title={`Monthly Increase`} count={userstats?.monthly_increase}/>
          </Grid>
        </Grid>




     </>


    )
}



const Stats = (props) => {

  const title=props.title;
  const count=props.count;


  return (
   <>
      <Stack  className='background-glossy' component={Card} p={5} direction="column" spacing={2} 
                      sx={{
                        alignContent:'center',
                        overflow: 'visible',
                        transition: 'all 0.5s',
                        position: 'relative',
                        border: 2,
                        borderColor: 'primary.main',
                        '&:hover': {
                          transform: 'translateY(-10px)',
                        },
                      }}
                    >


            <Typography variant="h2" align='center'>
              {count}
            </Typography>
            
            <Typography variant="h5" align='center'>
                {title}
            </Typography>



    </Stack>


   </>


  )
}




export default CommunityStats
