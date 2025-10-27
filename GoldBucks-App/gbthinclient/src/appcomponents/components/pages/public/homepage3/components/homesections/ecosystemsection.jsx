import React, { useEffect, useState } from 'react'

import image1 from "../../images/coin1.jpeg";
import image2 from "../../images/goldenbudha.jpg";
import image3 from "../../images/risingarch.jpg";
import image4 from "../../images/goldcalculator.jpg";
import image5 from "../../images/gbcommunity.jpg";
import image6 from "../../images/vault.jpg";

const EcoSystemSection = () => {

  const ecosystems = [
    {
      imgsrc: image1,
      title: 'Digital Gold',
      desc: 'We are the leading digital gold enablers, leveraging blockchain technology to provide innovative solutions to Gold Market.',
    },
    {
      imgsrc: image2,
      title: 'Powered by Blockchain',
      desc: 'Experience the seamless integration of technology and finance as we facilitate gold ventures.',
    },
    {
      imgsrc: image3,
      title: 'Join Gold Bucks Community',
      desc: 'Join our community and reap the best in class rewards for community growth',
    },
    {
      imgsrc: image4,
      title: 'Join Gold Bucks Community',
      desc: 'Join our community and reap the best in class rewards for community growth',
    },
    {
      imgsrc: image5,
      title: 'Join Gold Bucks Community',
      desc: 'Join our community and reap the best in class rewards for community growth',
    },
    {
      imgsrc: image6,
      title: 'Join Gold Bucks Community',
      desc: 'Join our community and reap the best in class rewards for community growth',
    },
  
  ];



    return (
     <>
    {/* <section className="u-align-center u-clearfix u-gradient u-section-2" id="sec-9fa0"> */}
    <section className="u-clearfix u-container-align-center u-gradient u-section-4" id="sec-c66d">
      
      <div className="u-clearfix u-sheet u-sheet-1">
        <h2 className="u-align-center u-text u-text-default-lg u-text-default-md u-text-default-sm u-text-default-xl u-text-palette-3-light-1 u-text-1" data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="0">
            <span className="u-icon u-icon-1">
                <svg  className="u-svg-content"  viewBox="0 0 58 58"  x="0"  y="0"  style={{ width: '1em', height: '1em' }}>

                <circle style={{ width: '1em', height: '1em', fill: 'currentColor' }} cx="29" cy="29" r="29"></circle><g>
                <polygon style={{ width: '1em', height: '1em', fill: '#FFFFFF' }} points="44,29 22,44 22,29.273 22,14 	"></polygon>
                <path style={{ width: '1em', height: '1em', fill: '#FFFFFF' }} d="M22,45c-0.16,0-0.321-0.038-0.467-0.116C21.205,44.711,21,44.371,21,44V14
                        c0-0.371,0.205-0.711,0.533-0.884c0.328-0.174,0.724-0.15,1.031,0.058l22,15C44.836,28.36,45,28.669,45,29s-0.164,0.64-0.437,0.826
                        l-22,15C22.394,44.941,22.197,45,22,45z M23,15.893v26.215L42.225,29L23,15.893z">

                </path>
        </g></svg></span>&nbsp;Digital Gold Solutions
        </h2>
        <p className="u-align-center u-text u-text-2" data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="250">Experience the seamless integration of technology and finance as we facilitate Gold market.</p>
        <div className="custom-expanded u-list u-list-1">
          <div className="u-repeater u-repeater-1">

          {ecosystems.map((carddata) => (
              <EcoCard carddata={carddata}/>
              ))
          }

            {/* <div className="u-align-center u-container-style u-gradient u-list-item u-radius u-repeater-item u-shape-round u-video-cover u-list-item-1" data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="500">
              <div className="u-container-layout u-similar-container u-valign-top u-container-layout-1">
                <img className="u-expanded-width u-image u-image-round u-radius u-image-1" 
                    src={image1} alt="" data-image-width="425" data-image-height="273"/>
                <h5 className="u-align-center u-text u-text-palette-3-dark-1 u-text-3">Digital Gold</h5>
                <p className="u-align-center u-text u-text-4"> We are the leading digital gold enablers, leveraging blockchain technology to provide innovative solutions to Gold Market.</p>
              </div>
            </div>
            <div className="u-align-center u-container-style u-gradient u-list-item u-radius u-repeater-item u-shape-round u-list-item-2" data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="500">
              <div className="u-container-layout u-similar-container u-valign-top u-container-layout-2">
                <img className="u-expanded-width u-image u-image-round u-radius u-image-2" 
                src={image2} 
                alt="" data-image-width="1280" data-image-height="960"/>
                <h5 className="u-align-center u-text u-text-palette-3-dark-1 u-text-5">Powered by Blockchain&nbsp;</h5>
                <p className="u-align-center u-text u-text-6"> Experience the seamless integration of technology and finance as we facilitate gold ventures.</p>
              </div>
            </div> */}
            <div className="u-align-center u-container-align-center u-container-style u-gradient u-list-item u-radius u-repeater-item u-shape-round u-video-cover u-list-item-3" data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="500">
              <div className="u-container-layout u-similar-container u-valign-top u-container-layout-3">
                <img className="u-expanded-width u-image u-image-round u-radius u-image-3" 
                src={image3} 
                alt="" data-image-width="1280" data-image-height="960"/>
                <h5 className="u-align-center u-text u-text-palette-3-dark-1 u-text-7">Ecosystem</h5>
                <p className="u-align-center u-text u-text-8"> 
                  Our mission is to empower the community, enabling them to explore Gold saving, SIP, Vaults, Trading, and Loans.</p>
              </div>
            </div>
            <div className="u-align-center u-container-style u-gradient u-list-item u-radius u-repeater-item u-shape-round u-video-cover u-list-item-4" data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="500">
              <div className="u-container-layout u-similar-container u-valign-top u-container-layout-4">
                <img className="u-expanded-width u-image u-image-round u-radius u-image-4" 
                src={image4} 
                alt="" data-image-width="1280" data-image-height="853"/>
                <h5 className="u-align-center u-text u-text-palette-3-dark-1 u-text-9">Gold Wallet</h5>
                <p className="u-align-center u-text u-text-10">
                  Enjoy the best features for your Gold Investments and management of Gold Assets. Wallet designed dedicatedly for Gold asset management</p>
              </div>
            </div>
            <div className="u-align-center u-container-style u-gradient u-list-item u-radius u-repeater-item u-shape-round u-video-cover u-list-item-5" data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="500">
              <div className="u-container-layout u-similar-container u-valign-top u-container-layout-5">
                <img className="u-expanded-width u-image u-image-round u-radius u-image-5" 
                src={image5} 
                alt="" data-image-width="1280" data-image-height="859"/>
                <h5 className="u-align-center u-text u-text-palette-3-dark-1 u-text-11">Community</h5>
                <p className="u-align-center u-text u-text-12">Join the other Gold ​enthusiasts. Don't be alone, Join our community.&nbsp;<br/>Get help, Get Guidance, Grow.
                </p>
              </div>
            </div>
            <div className="u-align-center u-container-align-center u-container-style u-gradient u-list-item u-radius u-repeater-item u-shape-round u-video-cover u-list-item-6" data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="500">
              <div className="u-container-layout u-similar-container u-valign-top u-container-layout-6">
                <img className="u-expanded-width u-image u-image-round u-radius u-image-6" 
                src={image6} 
                alt="" data-image-width="1280" data-image-height="792"/>
                <h5 className="u-align-center u-text u-text-palette-3-dark-1 u-text-13">Gold Vault</h5>
                <p className="u-align-center u-text u-text-14">Start your savings in Gold. Start your Systematic Investment plans. Lend and borrow with the Gold Assets</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
     </>


    )
}

function EcoCard(props){

  const carddata=props.carddata;
  const image =carddata.image;
  const title =carddata.title;
  const desc =carddata.desc;

  return(
    <>

      <div className="u-align-center u-container-style u-gradient u-list-item u-radius u-repeater-item u-shape-round u-video-cover u-list-item-1" 
          data-animation-name="customAnimationIn" data-animation-duration="1500" data-animation-delay="500">
        <div className="u-container-layout u-similar-container u-valign-top u-container-layout-1">
          <img className="u-expanded-width u-image u-image-round u-radius u-image-3" 
              src={image} alt="" data-image-width="425" data-image-height="273"/>
          <h5 className="u-align-center u-text u-text-palette-3-dark-1 u-text-3">{title}</h5>
          <p className="u-align-center u-text u-text-4"> {desc}</p>
        </div>
      </div>
    
    </>
  );
}

export default EcoSystemSection
