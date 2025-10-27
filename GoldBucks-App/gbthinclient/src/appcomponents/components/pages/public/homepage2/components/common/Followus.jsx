import React from 'react'
import { Link } from 'react-router-dom'
import twitter from "../../assets/images/twitter.svg"
import telegram from "../../assets/images/telegram.svg"
import cardshadow from "../../assets/images/ecardshadow.svg"
import stwitter from "../../assets/images/smtwitter.svg"
import stelegram from "../../assets/images/smtelegram.svg"
import gitub from "../../assets/images/git.svg"
import followimg from "../../assets/images/followimg.png"


const Followus = () => {
    return (
        <div className='follow home-section-1'>    
        <img src={followimg} className='follow-img' alt='follow'/>               
            <div className='f-card-sec'>
            <p className='p-text-1'> COMMUNITY </p>
            <h1 className='h-text-1'>FOLLOW US!</h1>
                <div className='row g-4 f-card-row'>
                    <div className='col-lg-8 col-md-6 col-12'>
                        <div className='card f-card'>
                            <img src={cardshadow} alt='shadow' className='f-c-shadow' />
                            <div className='f-card-content'>
                                <h2 className='h-text-2'>GOLD <span> BUCKS</span></h2>
                                <p className='p-text-2'> Explore and follow our social networks, so as not to miss any Lovely <br className='t-break break' /> Finance news!.</p>
                                <div className='social-links-left'>
                                    <Link to="">
                                        <img src={twitter} alt='twitter' className='twitter-img' />
                                    </Link>
                                    <Link to="">
                                        <img src={telegram} alt='twitter' className='twitter-img' />
                                    </Link>
                                </div>

                            </div>
                        </div>

                    </div>
                    <div className='col-lg-4 col-md-6 col-12 f-col-right'>
                        <div className='card f-r-card'>
                        <img src={cardshadow} alt='shadow' className='f-cr-shadow' />
                        <div className='f-card-content-r'>
                            <h2 className='h-text-3'>CONTACT <span> US</span></h2>
                            <div className='social-links-left'>
                                <Link to="">
                                    <img src={stwitter} alt='twitter' className='twitter-img-r' />
                                </Link>
                                <Link to="">
                                    <img src={stelegram} alt='twitter' className='twitter-img-r' />
                                </Link>
                                <Link to="">
                                    <img src={gitub} alt='twitter' className='twitter-img-r' />
                                </Link>
                            </div>
                        </div>

                        </div>     
                        <div className='card f-r-card'>
                        <img src={cardshadow} alt='shadow' className='f-cr-shadow' />
                        <div className='f-card-content-r'>
                            <h2 className='h-text-3'>SOCIAL<span> HANDLES</span></h2>
                            <div className='social-links-left'>
                                <Link to="">
                                    <img src={stwitter} alt='twitter' className='twitter-img-r' />
                                </Link>
                                <Link to="">
                                    <img src={stelegram} alt='twitter' className='twitter-img-r' />
                                </Link>
                                <Link to="">
                                    <img src={gitub} alt='twitter' className='twitter-img-r' />
                                </Link>
                            </div>
                        </div>

                        </div>   
                    </div>
                </div>

            </div>

        </div>
    )
}

export default Followus
