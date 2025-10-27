import React, { useState ,useEffect} from 'react'
// import logo from "../../assets/images/logo.svg"
import logosmall from "../../assets/images/logo-no-background-s2.png"
import logo from "../../assets/images/logo-no-background-s1.png"
import { LazyLoadImage } from 'react-lazy-load-image-component'
import { Link } from 'react-router-dom'
import shadow from "../../assets/images/navshad.svg"
import menu from "../../assets/images/menu.svg"
import close from "../../assets/images/close.svg"
import { Container, Toolbar } from '@mui/material'
import { useNavigate } from "react-router-dom";
import { URI_HOME, URI_LOGIN, URI_PB_DASHBOARD } from '@/appcomponents/components/api/URL'

const Navbar = () => {


    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navigate = useNavigate();
    const [isLoading, setIsLoading] = React.useState(false);		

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


    return (
     <>
        <div className='top-navbar'>
            <div className='navbar'>
                {/* <LazyLoadImage src={shadow} alt='shadow' className='navshadow' /> */}
                <div className='nav-start'>
                    <LazyLoadImage src={logo} alt='logo' className='blogo-img' onClick={(e) => handleSubmit(e,URI_HOME)}/>
                    {/* <LazyLoadImage src={logosmall} alt='logo' className='mobile-logo' onClick={(e) => handleSubmit(e,URI_HOME)}/>     */}
                    {/* <Link className='nav-link' onClick={(e) => handleSubmit(e,URI_HOME)}>Home</Link> */}
                    {/* <ul className={`nav-links ${isMenuOpen ? 'mobile-show' : 'mobile-hide'}`}> */}
                    {/* <ul className={`nav-links mobile-show`}> */}
                        {/* <li><Link to="" className='nav-link' onClick={(e) => handleSubmit(e,URI_HOME)}>Home</Link></li> */}
                        {/* <li><Link to="" className='nav-link'>Our EcoSystem</Link></li>                        
                        <li><Link to="" className='nav-link'>Community Program</Link></li> */}
                    {/* </ul> */}

                    <button className='btn-wallet' onClick={(e) => handleSubmit(e,URI_PB_DASHBOARD)}>
                        Public Dashboard
                    </button>

                </div>

                {/* <div className='nav-end'>

                    <button className={`menu-toggle desktop-hide ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu}>
                        <span className="menu-icon">
                            {
                                isMenuOpen ? <img src={close} className='menu-btn' />
                                    :
                                    <img src={menu} className='menu-btn' />
                            }
                        </span>
                    </button>

                </div> */}
            </div>
        </div>
    
     </>


    )
}

export default Navbar
