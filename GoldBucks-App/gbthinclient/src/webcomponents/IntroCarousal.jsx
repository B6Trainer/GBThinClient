import { useEffect } from 'react';
import { Stack } from "@mui/material";
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { URI_LOGIN, URI_PB_GBCOM, URI_PB_PORTFOLIO, URI_PB_SMLIST } from '@/appcomponents/components/api/URL';
import AppUtil from '@/utils/helpers/apputils';

const pictureLocation=`/webcomponents/img/intro-carousel/`;

function IntroCarousal() {
  
  const { getJoiningLink} = AppUtil();   

  const JOINING_LINK=getJoiningLink();

  const slidercontent = [
    {
      id:1,
      picture: `1.jpg`,
      cardName: 'Gold and Tech Fusion',
      buttonName:'Register an account',
      description: `GoldBucks is at the forefront of transforming the gold market by merging the timeless value of gold with the groundbreaking potential of decentralized finance (DeFi). Creating a borderless, transparent, and secure ecosystem where gold trading and investment are accessible to everyone, everywhere. By tokenizing gold and leveraging blockchain technology, GoldBucks enables instant transactions, fair pricing, and verifiable ownership, eliminating traditional barriers like middlemen and high fees.`,
      gotoLink: JOINING_LINK,
      newtab:'Y'
    },
    {
      id:2,
      picture: `2.jpg`,
      cardName: `Earn with GoldBuck's Community`,
      buttonName:'Know More',
      description: `Grow the GoldBucks community and earn rewards effortlessly! By inviting others to join, you become a community builder and earn USDT tokens with no commitment, no risk, and no human intervention. It's a seamless way to expand and thrive in a decentralized ecosystem!`,
      gotoLink: URI_PB_GBCOM
    },
    ,
    {
      id:3,
      picture: `3.jpg`,
      cardName: 'Join our Affiliate Program',
      buttonName:'Know More',
      description: `Unlock unlimited earning potential with the GoldBucks Affiliate Program! Share GoldBucks with your network using your unique affiliate link, and earn generous rewards for every successful referral. With no upfront costs or commitments, our program is designed to empower affiliates to grow alongside our decentralized community. Start earning today and be part of the movement redefining the gold market with blockchain technology!`,
      gotoLink: URI_PB_PORTFOLIO
    },
    {
      id:4,
      picture: `4.jpg`,
      cardName: 'Be connected with us',
      buttonName:'Connect with us',
      description: `Join the GoldBucks community online and stay updated with the latest news, insights, and opportunities! Follow us on social media to explore exciting updates about decentralized finance, gaming, and gold markets. Be part of the conversation, connect with like-minded enthusiasts, and never miss out on rewards and innovations. Follow us now and be at the heart of the GoldBucks revolution!`,
      gotoLink: URI_PB_SMLIST
    },

  ]


  return (
      <>
  {/* <!--==========================
    Intro Section
  ============================--> */}
  <section id="intro">
    <div className="intro-container">
      <div id="introCarousel" className="carousel  slide carousel-fade" data-ride="carousel">

        <ol className="carousel-indicators"></ol>

        <div className="carousel-inner" role="listbox">

            {slidercontent.map((sliderData) => (
              <CarousalCard sliderData={sliderData} key={sliderData.id}/>
              ))
            }

          {/* <div className="carousel-item active"   style={{ backgroundImage: "url('/webcomponents/img/intro-carousel/1.jpg')" }}>
            <div className="carousel-container">
              <div className="carousel-content">
                <h2>Gold and Tech Fusion</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <a href="#featured-services" className="btn-get-started scrollto">Get Started</a>
              </div>
            </div>
          </div>

          <div className="carousel-item"style={{ backgroundImage: "url('/webcomponents/img/intro-carousel/2.jpg')" }}>
            <div className="carousel-container">
              <div className="carousel-content">
                <h2>Decentralised Community</h2>
                <p>Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut.</p>
                <a href="#featured-services" className="btn-get-started scrollto">Get Started</a>
              </div>
            </div>
          </div>

          <div className="carousel-item" style={{ backgroundImage: "url('/webcomponents/img/intro-carousel/3.jpg')" }}>
            <div className="carousel-container">
              <div className="carousel-content">
                <h2>Web3 Products</h2>
                <p>Beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt omnis iste natus error sit voluptatem accusantium.</p>
                <a href="#featured-services" className="btn-get-started scrollto">Get Started</a>
              </div>
            </div>
          </div>

          <div className="carousel-item" style={{ backgroundImage: "url('/webcomponents/img/intro-carousel/4.jpg')" }}>
            <div className="carousel-container">
              <div className="carousel-content">
                <h2>Affiliate Programs</h2>
                <p>Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum.</p>
                <a href="#featured-services" className="btn-get-started scrollto">Get Started</a>
              </div>
            </div>
          </div>

          <div className="carousel-item" style={{ backgroundImage: "url('/webcomponents/img/intro-carousel/5.jpg')" }}>
            <div className="carousel-container">
              <div className="carousel-content">
                <h2>Franchisee Partner Program</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                <a href="#featured-services" className="btn-get-started scrollto">Get Started</a>
              </div>
            </div>
          </div> */}

        </div>

        <a className="carousel-control-prev" href="#introCarousel" role="button" data-slide="prev">
          <span className="carousel-control-prev-icon ion-chevron-left" aria-hidden="true"></span>
          <span className="sr-only">Previous</span>
        </a>

        <a className="carousel-control-next" href="#introCarousel" role="button" data-slide="next">
          <span className="carousel-control-next-icon ion-chevron-right" aria-hidden="true"></span>
          <span className="sr-only">Next</span>
        </a>

      </div>
    </div>
  </section>

      </>
  );
}

function CarousalCard(props) {

  const navigate = useNavigate();

  const sliderData=props.sliderData;
  const id=sliderData.id;
  const cardName=sliderData.cardName;
  const buttonName=sliderData.buttonName;
  const description=sliderData.description;
  const link=sliderData.gotoLink;
  const picture= `${pictureLocation}${sliderData.picture}`;
  const corousalClassName=(id == 1)?"carousel-item active":"carousel-item";
  const newTab=(sliderData?.newtab == 'Y');

	const gotoLink = async () => {

    if(newTab){
      window.open(link, '_blank');    
    }else{
      setTimeout(() => {
        navigate(link);
      }, 100);

    }
    

		

	}

  return (
      <>
          <div className={corousalClassName} style={{ backgroundImage: `url('${picture}')` }}>
            <div className="carousel-container">
              <div className="carousel-content">
                <h2>{cardName}</h2>
                <p>{description}</p>
                <a onClick={(e) => gotoLink()} className="btn-get-started scrollto">{buttonName}</a>
              </div>
            </div>
          </div>
      

      </>
  );
}

export default IntroCarousal;
