import { useEffect } from 'react';
import { Stack } from "@mui/material";

function Services() {
  
  return (
      <>
        <section id="services">
          <div className="container">

            <header className="section-header wow fadeInUp">
              <h3>Services</h3>
              <p>GoldBucks is committed to offer the cutting edge technologies for our community members. All our products are connected with web3 and decentralised service.</p>
            </header>

            <div className="row">

              <div className="col-lg-4 col-md-6 box wow bounceInUp" data-wow-duration="1.4s">
                <div className="icon"><i className="ion-ios-analytics-outline"></i></div>
                <h4 className="title"><a href="">Decentralized BlockChain Wallet</a></h4>
                <p className="description">All members will be able to use the niche wallet system. Helps you to perform various tasks with power of security and control.</p>
              </div>
              <div className="col-lg-4 col-md-6 box wow bounceInUp" data-wow-duration="1.4s">
                <div className="icon"><i className="ion-ios-bookmarks-outline"></i></div>
                <h4 className="title"><a href="">GB Swap</a></h4>
                <p className="description">Decentralised swap system to convert GBUSD to USDT. The swap system will be enhanced to operate for other token pairs</p>
              </div>
              <div className="col-lg-4 col-md-6 box wow bounceInUp" data-wow-duration="1.4s">
                <div className="icon"><i className="ion-ios-paper-outline"></i></div>
                <h4 className="title"><a href="">Trading Bots</a></h4>
                <p className="description">Gold bucks offers market leading trading bots, which helps you to trade and control your risks.</p>
              </div>
              <div className="col-lg-4 col-md-6 box wow bounceInUp" data-wow-delay="0.1s" data-wow-duration="1.4s">
                <div className="icon"><i className="ion-ios-speedometer-outline"></i></div>
                <h4 className="title"><a href="">Event Booking System</a></h4>
                <p className="description">GB members can host an event, distribute tickets and collect the payments. GB members can use Event Booking system for their onling and offline classes. Organizing personal and business meeting</p>
              </div>
              <div className="col-lg-4 col-md-6 box wow bounceInUp" data-wow-delay="0.1s" data-wow-duration="1.4s">
                <div className="icon"><i className="ion-ios-barcode-outline"></i></div>
                <h4 className="title"><a href="">Crypto Payment Gateway</a></h4>
                <p className="description">Integrate our payment gateway systems for you ecommerce needs. Collect the Crpto payments at ease.</p>
              </div>
              <div className="col-lg-4 col-md-6 box wow bounceInUp" data-wow-delay="0.1s" data-wow-duration="1.4s">
                <div className="icon"><i className="ion-ios-people-outline"></i></div>
                <h4 className="title"><a href="">GoldBucks Community</a></h4>
                <p className="description">Join the GoldBucks community and start your passive income. You can earn rewards by helping the community to grow.</p>
              </div>

            </div>

          </div>
        </section>

      </>
  );
}

export default Services;
