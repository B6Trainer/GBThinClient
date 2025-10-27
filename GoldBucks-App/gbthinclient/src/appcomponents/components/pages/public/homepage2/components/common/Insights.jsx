import React from 'react'
import cardimg from "../../assets/images/icardimg.svg"

const Insights = () => {
    return (
        <div className='insights home-section-1'>
            <div className='insight-card-sec' >
                <p className='p-text-1'> UPDATES </p>
                <h1 className='h-text-1'>OUR INSIGHTS</h1>

                <div className='row i-card-row'>
                    <div className='col-lg-4 col-md-6 col-12'>
                        <div className='card i-card'>
                            <div className='i-card-body'>
                                <img src={cardimg} alt='blog' className='i-card-img img-fluid' />
                            </div>
                            <div className='i-card-foot'>
                                <div className='i-foot-1'>
                                    <h4 className='h-text-2'>Merging of Token Announcement</h4>
                                    <p className='p-text-2'>June 20, 2024</p>
                                </div>
                                <div className='i-foot-2'>
                                    <button className='btn-read-more'>Read more</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-4 col-md-6 col-12'>
                        <div className='card i-card'>
                            <div className='i-card-body'>
                                <img src={cardimg} alt='blog' className='i-card-img img-fluid' />
                            </div>
                            <div className='i-card-foot'>
                                <div className='i-foot-1'>
                                    <h4 className='h-text-2'>Merging of Token Announcement</h4>
                                    <p className='p-text-2'>June 20, 2024</p>
                                </div>
                                <div className='i-foot-2'>
                                    <button className='btn-read-more'>Read more</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-4 col-md-6 col-12'>
                        <div className='card i-card'>
                            <div className='i-card-body'>
                                <img src={cardimg} alt='blog' className='i-card-img img-fluid' />
                            </div>
                            <div className='i-card-foot'>
                                <div className='i-foot-1'>
                                    <h4 className='h-text-2'>Merging of Token Announcement</h4>
                                    <p className='p-text-2'>June 20, 2024</p>
                                </div>
                                <div className='i-foot-2'>
                                    <button className='btn-read-more'>Read more</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>


        </div>
    )
}

export default Insights
