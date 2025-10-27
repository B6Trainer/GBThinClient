import { useEffect } from 'react';
import { Stack } from "@mui/material";
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { URI_LOGIN } from '@/appcomponents/components/api/URL';

const pictureLocation=`/webcomponents/img/intro-carousel/`;

function IntroCarousal() {
  
  const slidercontent = [
    {
      id:1,
      picture: `1.jpg`,
      cardName: 'Gold and Tech Fusion',
      buttonName:'Get Started',
      description: 'Oppurtinity to start with gold',
      gotoLink: URI_LOGIN
    },
    {
      id:2,
      picture: `2.jpg`,
      cardName: 'Build & Earn Community',
      buttonName:'Know More',
      description: `Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut.`,
      gotoLink: URI_LOGIN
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

          <div className="carousel-item active"   style={{ backgroundImage: "url('/webcomponents/img/intro-carousel/1.jpg')" }}>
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
          </div>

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
 


	const gotoLink = async () => {

		setTimeout(() => {
			navigate(link);
		}, 100);

	}

  return (
      <>
          <div className="carousel-item" style={{ backgroundImage: `url('${picture}')` }}>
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
