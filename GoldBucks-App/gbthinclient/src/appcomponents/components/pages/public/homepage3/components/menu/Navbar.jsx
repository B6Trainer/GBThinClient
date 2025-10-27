import React, { useEffect, useState } from 'react'
//import "../../nicepage.css"
//import "../../index.css"

import { URI_HOME, URI_PB_COMM_OVERVIEW, URI_PB_DASHBOARD } from '@/appcomponents/components/api/URL'

import { useNavigate } from "react-router-dom"
import logo from "../../images/logo-no-background.png"
import logosmall from '@/assets/images/logo/png/logo-small.png';
const Navbar = () => {


    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);		

    const handleSubmit = async (e,uri) => {
          e.preventDefault();
          
          setIsLoading(true);
          setTimeout(() => {
              navigate(uri);
        setIsLoading(false);
          }, 1000);
    
    };


    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    useEffect(() => {    
        console.log(" Use effect[isMenuOpen] initialising ",isMenuOpen);     
        
    }, [isMenuOpen]);


    useEffect(() => {
        const script1 = document.createElement('script');
        script1.src = "../../jquery.js";
        script1.defer = true;
        document.body.appendChild(script1);
    
        // const script2 = document.createElement('script');
        // script2.src = "../../nicepage.js";
        // script2.defer = true;
        // document.body.appendChild(script2);
    
        return () => {
          document.body.removeChild(script1);
          //document.body.removeChild(script2);
        };
      }, []);

    return (
     <>
             <div className="u-clearfix u-gradient u-header u-header u-sticky" id="sec-04cf">
             <div className="u-clearfix u-sheet u-valign-middle u-sheet-1" 
                                                             style={{
                                                                alignContent: 'center',
                                                                paddingLeft: '30px',
                                                                paddingRight: '30px'
                                                                
                                                            }}
                                                            >
                <a className="infinite u-image u-logo u-image-1 pulse" data-image-width="150" data-image-height="57" data-animation-name="pulse" 
                            data-animation-duration="1000" data-animation-delay="0" data-animation-direction=""
                            style={{
                                willChange: 'transform',
                                animationDuration: '1000ms',
                                animationName: 'pulse',
                              }}>

                    <img src={logo} className="u-logo-image u-logo-image-1" alt="Logo" />

                </a>

                    <nav className="u-menu u-menu-one-level u-offcanvas u-menu-1">
                        <div className="menu-collapse" style={{ fontSize: '1rem', letterSpacing: '0px', fontWeight: 700, fontStyle: 'italic' }}>

                            <a className="u-button-style u-custom-left-right-menu-spacing u-custom-padding-bottom u-custom-text-active-color u-custom-text-color u-custom-text-hover-color u-custom-top-bottom-menu-spacing u-nav-link u-text-active-palette-3-dark-1 u-text-hover-palette-3-dark-2 u-text-palette-3-base" href="#">
                            <svg className="u-svg-link" viewBox="0 0 24 24">
                                <use href="#menu-hamburger"></use>
                            </svg>

                            <svg className="u-svg-content"
                                version="1.1"
                                id="menu-hamburger"
                                viewBox="0 0 16 16"
                                x="0px" y="0px"
                                xmlns="http://www.w3.org/2000/svg"
                                xmlnsXlink="http://www.w3.org/1999/xlink"
                                >
                                <g>
                                    <rect y="1" width="16" height="2"></rect>
                                    <rect y="7" width="16" height="2"></rect>
                                    <rect y="13" width="16" height="2"></rect>
                                </g>
                            </svg>

                            </a>
                        </div>

                        {/* Desktop view */}
                        <div className="u-custom-menu u-nav-container">
                            <ul className="u-nav u-unstyled u-nav-1">



                                <li className="u-nav-item">
                                    <a className="u-button-style u-nav-link u-text-active-palette-3-base u-text-hover-palette-3-dark-3 u-text-palette-3-dark-2"
                                        style={{ padding: '10px 20px' }}
                                        onClick={(e) => handleSubmit(e,URI_HOME)}>
                                        My Gold Bucks
                                    </a>
                                </li>

                                <li className="u-nav-item">
                                    <a className="u-button-style u-nav-link u-text-active-palette-3-base u-text-hover-palette-3-dark-3 u-text-palette-3-dark-2"
                                        style={{ padding: '10px 20px' }}
                                        onClick={(e) => handleSubmit(e,URI_PB_COMM_OVERVIEW)}>
                                        Community
                                    </a>
                                </li>
                               

                                <li className="u-nav-item">
                                    <a className="u-button-style u-nav-link u-text-active-palette-3-base u-text-hover-palette-3-dark-3 u-text-palette-3-dark-2"
                                        style={{ padding: '10px 20px' }}
                                        onClick={(e) => handleSubmit(e,URI_PB_DASHBOARD)}>
                                        Public Dashboard
                                    </a>
                                </li>

                            </ul>
                        </div>

                        {/* Mobile view */}
                        <div className="u-custom-menu u-nav-container-collapse">
                            <div className="u-container-style u-inner-container-layout u-opacity u-opacity-95 u-palette-3-light-2 u-sidenav">
                                <div className="u-inner-container-layout u-sidenav-overflow">
                                    <div className="u-menu-close">

                                    </div>

                                    <a className="infinite u-image u-logo u-image-1 pulse" data-image-width="100" data-image-height="57" data-animation-name="pulse" 
                                                data-animation-duration="1000" data-animation-delay="0" data-animation-direction=""
                                                style={{
                                                    alignContent: 'center',
                                                    paddingLeft: '20px',
                                                    willChange: 'transform',
                                                    animationDuration: '1000ms',
                                                    animationName: 'pulse',
                                                }}>

                                        <img src={logosmall} className="u-logo-image u-logo-image-1" alt="Logo" />

                                    </a>

                                    <ul className="u-align-center u-nav u-popupmenu-items u-text-active-palette-3-dark-2 
                                                    u-text-hover-palette-3-dark-3 u-text-palette-3-base u-unstyled u-nav-2">
                                        
                                        
                                        <li className="u-nav-item">
                                            <a className="u-button-style u-nav-link" onClick={(e) => handleSubmit(e,URI_HOME)}>
                                                My Gold Bucks
                                            </a>
                                        </li>

                                        <li className="u-nav-item">
                                            <a className="u-button-style u-nav-link" onClick={(e) => handleSubmit(e,URI_PB_COMM_OVERVIEW)}>
                                                Community
                                            </a>
                                        </li>
                                        
                                        <li className="u-nav-item">
                                            <a className="u-button-style u-nav-link" onClick={(e) => handleSubmit(e,URI_PB_DASHBOARD)}>
                                                Public Dashboard
                                            </a>
                                        </li>



                                    </ul>
                                </div>
                            </div>
                            <div className="u-menu-overlay u-opacity u-opacity-70 u-palette-3-light-3">

                            </div>
                        </div>
                    </nav>
                </div>
             </div>

    
     </>


    )
}

export default Navbar
