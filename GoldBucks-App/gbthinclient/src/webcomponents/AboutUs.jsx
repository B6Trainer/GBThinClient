import { useEffect } from 'react';
import { Stack } from "@mui/material";

function AboutUs() {
  
  return (
      <>
        <section id="about">
          <div className="container">

            <header className="section-header">
              <h3>About Us</h3>
              <p>
                {
                  `Gold Bucks is a forward-thinking Web3 solution provider, bridging the gap between traditional gold markets and decentralized finance (DeFi) using blockchain technology.

We aim to revolutionize the way gold is transacted, invested, and secured by offering innovative, blockchain-powered products. Our goal is to provide transparency, security, and convenience in the gold market while fostering a robust and engaged community.

Our solutions will allow gold traders, investors, and enthusiasts to seamlessly engage with digital assets while keeping gold at the core of the value proposition.`
                }
              </p>
            </header>

            <div className="row about-cols">

              <div className="col-md-4 wow fadeInUp">
                <div className="about-col">
                  <div className="img">
                    <img src="/webcomponents/img/about-vision.jpg" alt="" className="img-fluid"/>
                    <div className="icon"><i className="ion-ios-eye-outline"></i></div>
                  </div>
                  <h2 className="title"><a href="#">Our Vision</a></h2>
                  <p>
                    {
                      `Our vision is to be the leading Web3 platform transforming the gold industry by enabling decentralized ownership, investment, and lending backed by physical and digital gold assets.`
                    }
                  </p>
                </div>
              </div>

              <div className="col-md-4 wow fadeInUp" data-wow-delay="0.1s">
                <div className="about-col">
                  <div className="img">
                    <img src="/webcomponents/img/about-mission.jpg" alt="" className="img-fluid"/>
                    <div className="icon"><i className="ion-ios-speedometer-outline"></i></div>
                  </div>
                  <h2 className="title"><a href="#">Our Mission</a></h2>
                  <p>
                    {
                      `To build a vibrant community of gold enthusiasts, investors, and traders who collaborate, share knowledge, and grow wealth together. 
                      To offer eco-friendly and sustainable solutions that reduce the carbon footprint of gold trading and investment by leveraging blockchain technology.`
                    }
                  </p>
                </div>
              </div>

              <div className="col-md-4 wow fadeInUp" data-wow-delay="0.2s">
                <div className="about-col">
                  <div className="img">
                    <img src="/webcomponents/img/about-plan.jpg" alt="" className="img-fluid"/>
                    <div className="icon"><i className="ion-ios-list-outline"></i></div>
                  </div>
                  <h2 className="title"><a href="#">Our Plan</a></h2>
                  <p>
                  {
                      `
                      Building a strong community which is self sufficient.
                      Build highly effective web3 products on Trading, Gaming, Wallets to generate revenue for the community.
Using blockchain technology, empower individuals and businesses to invest, trade, and manage gold assets securely.`
                    }
                  </p>
                </div>
              </div>



            </div>

          </div>
        </section>

      </>
  );
}

export default AboutUs;
