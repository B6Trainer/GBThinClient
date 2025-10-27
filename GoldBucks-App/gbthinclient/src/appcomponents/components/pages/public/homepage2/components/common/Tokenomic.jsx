import React from 'react'
import cardshadow from "../../assets/images/topshad.svg"
import { LazyLoadComponent, LazyLoadImage } from 'react-lazy-load-image-component'
import king from "../../assets/images/king.svg"
import locket from "../../assets/images/locket.svg"


const Tokenomic = () => {
    return (
        <div className='tokenomic home-section-1'>
            <p className='p-text-1'>ABOUT US</p>
            <h1 className='h-text-1'>STATS & ROADMAPS</h1>
            <div className='t-card-sec'>
                <div className='row g-5'>
                    <div className='col-lg-6 col-md-6 col-12 '>
                        <div className='card t-card'>
                            <img src={cardshadow} alt='shadow' className='t-shadow' />
                            <img src={king} alt='king' className='tcol-img-1' />
                            <div className='t-card-content'>
                                <p className='p-text-2'> Total members </p>
                                <h4 className='h-text-2 '> 100+ Gold Bucks Members </h4>
                            </div>
                        </div>
                        <div className='card t-card t-card-m'>
                        <img src={cardshadow} alt='shadow' className='t-shadow' />
                        <img src={locket} alt='king' className='tcol-img-2' />
                            <div className='t-card-content t-card-content-p'>
                                <p className='p-text-2'>Rewards Distributed:</p>
                                <h4 className='h-text-2 '>1000+ </h4>
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-6 col-md-6 col-12'>
                        <div className='t-card-r'>
                            <div className='col-lg-10 col-md-10 col-10 t-r-card-col'>
                                <div className='t-in-card'>
                                    <h3 className='h-text-3'> Rewards distributed by Smart Contract </h3>
                                </div>
                                <div className='t-in-card'>
                                    <h3 className='h-text-3'> Decentralized Reward Swap </h3>
                                </div>
                                <div className='t-in-card-big'>
                                    <p className='p-text-3'>Slots</p>
                                    <h2 className='h-text-4'>10 Gold Slots</h2>
                                </div>
                                <div className='t-in-card-big'>
                                    <p className='p-text-3'>Reward Types</p>
                                    <h2 className='h-text-4'>Level Mining / Upgrade Mining / Super Placement Mining</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>


        </div>
    )
}

export default Tokenomic
