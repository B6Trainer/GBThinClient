import React, { useEffect, useState } from 'react'


const SectionHeader = (props) => {

  const headerTitle=props.title;
  const subTitle=props.subtitle;

    return (
     <>
    {/* <section className="u-align-center u-clearfix u-gradient u-section-2" id="sec-9fa0"> */}
    <section className="u-clearfix u-container-align-center u-gradient u-section-4" id="sec-c66d">
      
      <div className="u-clearfix u-sheet u-sheet-1">
      <h2 className="u-align-center u-text u-text-default-lg u-text-default-md u-text-default-sm u-text-default-xl u-text-palette-3-dark-1 u-text-1" data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="0">
                  <span className="u-icon u-icon-1">
                      <svg  className="u-svg-content"  viewBox="0 0 58 58"  x="0"  y="0"  style={{ width: '1em', height: '1em' }}>

                      <circle style={{ width: '1em', height: '1em', fill: 'currentColor' }} cx="29" cy="29" r="29"></circle><g>
                      <polygon style={{ width: '1em', height: '1em', fill: '#FFFFFF' }} points="44,29 22,44 22,29.273 22,14 	"></polygon>
                      <path style={{ width: '1em', height: '1em', fill: '#FFFFFF' }} d="M22,45c-0.16,0-0.321-0.038-0.467-0.116C21.205,44.711,21,44.371,21,44V14
                              c0-0.371,0.205-0.711,0.533-0.884c0.328-0.174,0.724-0.15,1.031,0.058l22,15C44.836,28.36,45,28.669,45,29s-0.164,0.64-0.437,0.826
                              l-22,15C22.394,44.941,22.197,45,22,45z M23,15.893v26.215L42.225,29L23,15.893z">

                      </path>
              </g></svg></span>&nbsp;{headerTitle}
              </h2>
        <p className="u-align-center u-text u-text-2" data-animation-name="customAnimationIn" 
              data-animation-duration="1500" data-animation-delay="250">
                {subTitle}
        </p>

      </div>
    </section>
    
     </>


    )
}



export default SectionHeader
