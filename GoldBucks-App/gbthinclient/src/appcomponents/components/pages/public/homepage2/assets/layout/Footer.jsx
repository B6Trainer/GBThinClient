import React from 'react'
import { Link } from 'react-router-dom'
import logo from "../../assets/images/logo.svg"
import topshadow from "../../assets/images/topshad.svg"


const Footer = () => {
    return (
        <div className='footer'>
            <img src={topshadow} alt='shadow' className='foot-top-shadow'/>
            <div className='footer-content'>
                <div className='row g-4 foot-link-row'>
                    <div className='col-lg-6 col-md-12 col-12'>
                        <div className='fc-left'>
                            <h2 className='h-text-1'>With Gold bucks, make your biggest Gold <br className='break' />
                                dreams come true with a little love.</h2>
                            <p className='p-text-1 '> Discover our Swap, Wallet and Staking services in the <br className='break' />
                                Lovely Finance ecosystem.</p>

                        </div>
                    </div>
                    <div className='col-lg-6 col-md-12 col-12'>
                        <div className='row g-4'>
                            <div className='col-lg-6 col-md-6 col-12'>
                                <div className='fc-right'>
                                    <div className='fc-r-bg'>
                                        <h5 className='h-text-2'>Corporate</h5>
                                        <ul className='foot-ul'>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>About Us</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Join Us</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Media Kit</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>News & Announcements</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'> Security </Link>
                                            </li>
                                        </ul>
                                    </div>


                                </div>
                            </div>
                            <div className='col-lg-6 col-md-6 col-12'>
                                <div className='fc-right'>
                                    <div className='fc-r-bg'>
                                        <h5 className='h-text-2'>Ecosystem</h5>
                                        <ul className='foot-ul'>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Lovely Swap</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Lovely Wallet</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Lovely Staking</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className='col-lg-6 col-md-6 col-12'>
                                <div className='fc-right'>
                                    <div className='fc-r-bg'>
                                        <h5 className='h-text-2'>Resources</h5>
                                        <ul className='foot-ul'>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Whitepaper</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Audits</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Even</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Contracts</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Verfication Cent </Link>
                                            </li>
                                        </ul>
                                    </div>


                                </div>
                            </div>
                            <div className='col-lg-6 col-md-6 col-12'>
                                <div className='fc-right'>
                                    <div className='fc-r-bg'>
                                        <h5 className='h-text-2'>Legal</h5>
                                        <ul className='foot-ul'>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Terms of Use</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Privacy Policy</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>risk Disclosure</Link>
                                            </li>
                                            <li className='foot-li'>
                                                <Link to="" className='foot-link'>Law Enforcement Request</Link>
                                            </li>
                                        </ul>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='foot-bottom'>
                    <div className='row g-4 foot-bot-row'>
                        <div className='col-lg-6 col-md-12 col-12'>
                            <div className='foot-bot-1'>
                            <img src={logo} alt='logo' className='foot-logo' />
                            <p className='p-text-2'>© <span>2022-2024.</span> All rights reserved.</p>
                            </div>                        
                        </div>
                        <div className='col-lg-6 col-md-12 col-12'>
                        <div className='foot-bot-1'>
                            <p className='p-text-3'>All listed company names are trademarks ™ or registered trademarks ® of their respective holders.</p>
                            </div> 
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer
