import React from 'react'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import goldtext from "../../assets/images/goldtext.svg"
import walletimg from "../../assets/images/wallet.svg"
import vault from "../../assets/images/Vault.svg"
import cashimg from "../../assets/images/cash.svg"
import loanimg from "../../assets/images/loan.svg"
import errorimg from "../../assets/images/error.svg"
import yellowline from "../../assets/images/yellowline.svg"
import cardshadow from "../../assets/images/ecardshadow.svg"
import topshadow from "../../assets/images/topshad.svg"
import { Grid, Stack } from '@mui/material'

const Ecosystem = () => {
    return (
        <div className='eco-system home-section-1'>
            <p className='p-text-1'>DISCOVER PRODUCTS</p>
            <h1 className='h-text-1'>OUR ECOSYSTEM</h1>
            <div className='eco-card-sec'>

            <Stack direction="row" alignItems="center" spacing={2}>
            <Grid container spacing={1} mb={5}>
                <Grid spacing={2} item xs={12} sm={6} md={6} >


                        <Stack className='card e-card'>
                            <img src={walletimg} className='e-card-img' alt='wallet' />
                            <img src={cardshadow} alt='shadow' className='shadow-e' />
                            <img src={topshadow} alt='shadow' className='shadow-b' />
                            <div className='e-card-body'>
                                <h2 className='h-text-2'>
                                    <LazyLoadImage src={goldtext} alt='gold' className='gold-text-img' />
                                    WALLET
                                </h2>
                                <p className='p-text-2'>
                                    Stay secure and Leverage with our <br />
                                    cutting edge features
                                </p>
                                <LazyLoadImage src={yellowline} className='yellow-line' alt='yellow-line' />
                            </div>
                            <div className='e-card-foot'>
                                <button className='btn-play'> Play </button>
                                <LazyLoadImage src={errorimg} alt='error' className='error-img' />
                            </div>
                        </Stack>

                        <div className='card e-card'>
                            <img src={vault} className='e-card-img' alt='wallet' />
                            <img src={cardshadow} alt='shadow' className='shadow-e' />
                            <img src={topshadow} alt='shadow' className='shadow-b' />
                            <div className='e-card-body'>
                                <h2 className='h-text-2'>
                                    <LazyLoadImage src={goldtext} alt='gold' className='gold-text-img' />
                                    VAULT
                                </h2>
                                <p className='p-text-2'>
                                    Buy and store your <br />
                                    digital gold asset

                                </p>
                                <LazyLoadImage src={yellowline} className='yellow-line' alt='yellow-line' />
                            </div>
                            <div className='e-card-foot'>
                                <button className='btn-play'> Play </button>
                                <LazyLoadImage src={errorimg} alt='error' className='error-img' />
                            </div>
                        </div>

                </Grid>
            </Grid>
            </Stack>
                <div className='row g-5'>
                    <div  className='col-lg-6 col-md-6 col-12'>
                        <div className='card e-card'>
                            <img src={walletimg} className='e-card-img' alt='wallet' />
                            <img src={cardshadow} alt='shadow' className='shadow-e' />
                            <img src={topshadow} alt='shadow' className='shadow-b' />
                            <div className='e-card-body'>
                                <h2 className='h-text-2'>
                                    <LazyLoadImage src={goldtext} alt='gold' className='gold-text-img' />
                                    WALLET
                                </h2>
                                <p className='p-text-2'>
                                    Stay secure and Leverage with our <br />
                                    cutting edge features
                                </p>
                                <LazyLoadImage src={yellowline} className='yellow-line' alt='yellow-line' />
                            </div>
                            <div className='e-card-foot'>
                                <button className='btn-play'> Play </button>
                                <LazyLoadImage src={errorimg} alt='error' className='error-img' />
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-6 col-md-6 col-12'>
                        <div className='card e-card'>
                            <img src={vault} className='e-card-img' alt='wallet' />
                            <img src={cardshadow} alt='shadow' className='shadow-e' />
                            <img src={topshadow} alt='shadow' className='shadow-b' />
                            <div className='e-card-body'>
                                <h2 className='h-text-2'>
                                    <LazyLoadImage src={goldtext} alt='gold' className='gold-text-img' />
                                    VAULT
                                </h2>
                                <p className='p-text-2'>
                                    Buy and store your <br />
                                    digital gold asset

                                </p>
                                <LazyLoadImage src={yellowline} className='yellow-line' alt='yellow-line' />
                            </div>
                            <div className='e-card-foot'>
                                <button className='btn-play'> Play </button>
                                <LazyLoadImage src={errorimg} alt='error' className='error-img' />
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-6 col-md-6 col-12'>
                        <div className='card e-card'>
                            <img src={cashimg} className='e-card-img' alt='wallet' />
                            <img src={cardshadow} alt='shadow' className='shadow-e' />
                            <img src={topshadow} alt='shadow' className='shadow-b' />
                            <div className='e-card-body'>
                                <h2 className='h-text-2'>
                                    <LazyLoadImage src={goldtext} alt='gold' className='gold-text-img' />
                                    LOAN
                                </h2>
                                <p className='p-text-2'>
                                    Get loan based on your <br />
                                    digital gold asset

                                </p>
                                <LazyLoadImage src={yellowline} className='yellow-line' alt='yellow-line' />
                            </div>
                            <div className='e-card-foot'>
                                <button className='btn-play'> Play </button>
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-6 col-md-6 col-12'>
                        <div className='card e-card'>
                            <img src={loanimg} className='e-card-img' alt='wallet' />
                            <img src={cardshadow} alt='shadow' className='shadow-e' />
                            <img src={topshadow} alt='shadow' className='shadow-b' />
                            <div className='e-card-body'>
                                <h2 className='h-text-2'>
                                    <LazyLoadImage src={goldtext} alt='gold' className='gold-text-img' />
                                    SIP
                                </h2>
                                <p className='p-text-2'>
                                    Build your wealth through systematic buying<br />
                                    of digital gold asset
                                </p>
                                <LazyLoadImage src={yellowline} className='yellow-line' alt='yellow-line' />
                            </div>
                            <div className='e-card-foot'>
                                <button className='btn-play'> Play </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Ecosystem
