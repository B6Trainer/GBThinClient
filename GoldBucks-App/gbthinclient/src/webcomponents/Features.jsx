import { useEffect } from 'react';
import { Stack } from "@mui/material";

function Features() {
  
  return (
      <>
            <section id="featured-services">
              <div className="container">
                <div className="row">

                  <div className="col-lg-3 box">
                    <i className="ion-ios-heart-outline"></i>
                    <h4 className="title"><a href="">Decentralized Community</a></h4>
                    <p className="description">{`GoldBucks is more than a platform; it’s a thriving, decentralized community where power and prosperity belong to everyone. Built on the principles of transparency, equality, and collective empowerment, GoldBucks eliminates the need for middlemen, placing control directly in the hands of its members. Here, decisions aren’t dictated by a central authority but are guided by the collective voice of our community.`}</p>
                  </div>

                  <div className="col-lg-3 box box-bg">
                    <i className="ion-ios-heart-outline"></i>
                    <h4 className="title"><a href="">Gold Markets</a></h4>
                    <p className="description">{`GoldBucks combines the enduring value of gold with the innovation of decentralized finance, creating a transparent, secure, and accessible ecosystem. By tokenizing gold on the blockchain, we enable instant transactions, fair pricing, and verifiable ownership without intermediaries. Join us to experience the future of gold trading—borderless, liquid, and truly decentralized.`}</p>
                  </div>

                  <div className="col-lg-3 box">
                    <i className="ion-ios-heart-outline"></i>
                    <h4 className="title"><a href="">Gaming</a></h4>
                    <p className="description">{`GoldBucks brings the thrill of gaming into the decentralized world, offering a fair, transparent, and rewarding experience for players. Powered by blockchain technology, our gaming ecosystem ensures secure in-game transactions, true ownership of digital assets, and provably fair gameplay. Step into a new era of gaming where decentralization empowers players and redefines the rules of play.`}</p>
                  </div>

                  <div className="col-lg-3 box box-bg">
                    <i className="ion-ios-heart-outline"></i>
                    <h4 className="title"><a href="">Technology</a></h4>
                    <p className="description">{`GoldBucks harnesses the power of Web3 and blockchain to deliver cutting-edge technical solutions for the modern digital economy. Our advanced wallet system ensures seamless and secure asset management, empowering users with total control and transparency. We develop innovative DApps that bring exciting utilities and experiences to life. Additionally, our blockchain-powered payment gateways enable fast, reliable, and borderless transactions.`}</p>
                  </div>

                </div>
              </div>
            </section>

      </>
  );
}

export default Features;
