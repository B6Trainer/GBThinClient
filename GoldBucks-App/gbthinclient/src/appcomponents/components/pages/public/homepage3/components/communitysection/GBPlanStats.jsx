import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const compName='GBPlanStats: '
const GBPlanStats = () => {
  
  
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

    return (
     <>
        <section className="u-align-center u-clearfix u-container-align-center u-palette-3-light-3 u-section-8" id="carousel_240b">
          <div className="u-clearfix u-sheet u-sheet-1">
            <h2 className="u-align-center u-text u-text-default u-text-palette-3-base u-text-1" 
                data-animation-name="customAnimationIn" data-animation-duration="1000">
              Community Stats
            </h2>
            <div className="u-expanded-width u-layout-horizontal u-list u-list-1">
              <div className="u-repeater u-repeater-1">
                <CardDisplay title={`Total Member`} count={userstats?.total_count}/>
                <CardDisplay title={`Today Joiners`} count={userstats?.today_count}/>
                <CardDisplay title={`Monthly Joiners`} count={userstats?.current_month_count}/>
                <CardDisplay title={`Monthly Increase`} count={userstats?.monthly_increase}/>
                
              </div>
              <a className="u-absolute-vcenter u-gallery-nav u-gallery-nav-prev u-hover-palette-3-light-3 u-icon-circle u-opacity u-opacity-70 
                u-palette-3-base u-spacing-10 u-text-white u-gallery-nav-1"  role="button">
                <span aria-hidden="true">
                  <svg viewBox="0 0 451.847 451.847">
                    <path d="M97.141,225.92c0-8.095,3.091-16.192,9.259-22.366L300.689,9.27c12.359-12.359,32.397-12.359,44.751,0
                    c12.354,12.354,12.354,32.388,0,44.748L173.525,225.92l171.903,171.909c12.354,12.354,12.354,32.391,0,44.744
                    c-12.354,12.365-32.386,12.365-44.745,0l-194.29-194.281C100.226,242.115,97.141,234.018,97.141,225.92z" />
                  </svg>
                </span>
                <span className="sr-only">
                  <svg viewBox="0 0 451.847 451.847">
                    <path d="M97.141,225.92c0-8.095,3.091-16.192,9.259-22.366L300.689,9.27c12.359-12.359,32.397-12.359,44.751,0
                    c12.354,12.354,12.354,32.388,0,44.748L173.525,225.92l171.903,171.909c12.354,12.354,12.354,32.391,0,44.744
                    c-12.354,12.365-32.386,12.365-44.745,0l-194.29-194.281C100.226,242.115,97.141,234.018,97.141,225.92z" />
                  </svg>
                </span>
              </a>

              <a className="u-absolute-vcenter-lg u-absolute-vcenter-md u-absolute-vcenter-sm u-absolute-vcenter-xl 
                            u-gallery-nav u-gallery-nav-next u-hover-palette-3-light-3 u-icon-circle u-opacity u-opacity-70 
                            u-palette-3-base u-spacing-10 u-text-white u-gallery-nav-2" role="button">
                <span aria-hidden="true">
                  <svg viewBox="0 0 451.846 451.847">
                    <path d="M345.441,248.292L151.154,442.573c-12.359,12.365-32.397,12.365-44.75,0c-12.354-12.354-12.354-32.391,0-44.744
                              L278.318,225.92L106.409,54.017c-12.354-12.359-12.354-32.394,0-44.748c12.354-12.359,32.391-12.359,44.75,0l194.287,194.284
                              c6.177,6.18,9.262,14.271,9.262,22.366C354.708,234.018,351.617,242.115,345.441,248.292z">
                    </path>
                  </svg>
                </span>
                <span className="sr-only">
                  <svg viewBox="0 0 451.846 451.847">
                    <path d="M345.441,248.292L151.154,442.573c-12.359,12.365-32.397,12.365-44.75,0c-12.354-12.354-12.354-32.391,0-44.744
                              L278.318,225.92L106.409,54.017c-12.354-12.359-12.354-32.394,0-44.748c12.354-12.359,32.391-12.359,44.75,0l194.287,194.284
                              c6.177,6.18,9.262,14.271,9.262,22.366C354.708,234.018,351.617,242.115,345.441,248.292z">
                    </path>
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </section>

     </>


    )
}


const CardDisplay = (props) => {

  const stat=props.count;
  const title= props.title
  const nodeid= `GB1001`

  return (
   <>
            <div className="u-container-align-center u-container-style u-list-item u-radius u-repeater-item u-shape-round u-white u-list-item-1" 
                  data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="500">
              <div className="u-container-layout u-similar-container u-valign-top u-container-layout-1">
              <h5 className="u-align-center u-text u-text-2">{title}</h5>
                <div alt="" className="custom-expanded u-image u-image-circle u-preserve-proportions u-image-2" data-image-width="626" 
                      data-image-height="417" data-animation-name="customAnimationIn" data-animation-duration="1250" data-animation-delay="250">                        
                      </div>

                {/* <h6 className="u-align-center u-custom-font u-text u-text-font u-text-3">{stat}</h6> */}
                <h5 className="u-align-center u-text u-text-2">{stat}</h5>

              </div>
            </div>
  
   </>


  )
}

export default GBPlanStats
