import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "./carousel.css";


import image1 from "../../images/coin1.jpeg";
import image5 from "../../images/gbcommunity.jpg";
import image4 from "../../images/goldcalculator.jpg";
import image2 from "../../images/goldenbudha.jpg";
import image3 from "../../images/risingarch.jpg";
import image6 from "../../images/vault.jpg";
import SectionHeader from "./sectionheader";


const ecosystems = [
  {
    imgsrc: image1,
    title: 'Digital Gold',
    desc: 'We are the leading digital gold enablers, leveraging blockchain technology to provide innovative solutions to Gold Market.',
  },
  {
    imgsrc: image2,
    title: 'Powered by Blockchain',
    desc: 'Experience the seamless integration of technology and finance as we facilitate gold ventures.',
  },
  {
    imgsrc: image3,
    title: 'Ecosystem',
    desc: 'Our mission is to empower the community, enabling them to explore Gold saving, SIP, Vaults, Trading, and Loans',
  },
  {
    imgsrc: image4,
    title: 'Gold Wallet',
    desc: 'Enjoy the best features for your Gold Investments and management of Gold Assets. Wallet designed dedicatedly for Gold asset management',
  },
  {
    imgsrc: image5,
    title: 'Community',
    desc: `Join the other Gold ​enthusiasts. Don't be alone, Join our community.Get help, Get Guidance, Grow.`,
  },
  {
    imgsrc: image6,
    title: 'Gold Vault',
    desc: 'Start your savings in Gold. Start your Systematic Investment plans. Lend and borrow with the Gold Assets',
  },

];


const NewEcoSystem = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
  };

  const headerTitle='Digital Gold Solution'
  const subTitle='Experience the seamless integration of technology and finance as we facilitate Gold market!'
  return (
    <>
   
      <SectionHeader title={headerTitle} subtitle={subTitle} />
    
      <div className="carousel-container">
        <Slider {...settings}>


        {ecosystems.map((sliderData) => (
              <SliderBox sliderData={sliderData}/>
              ))
        }


        </Slider>
      </div>

    </>
  );
};




function SliderBox(props){

  const sliderData=props.sliderData;
  const imageSource=sliderData.imgsrc;
  const title=sliderData.title;
  const desc=sliderData.desc;

  return(
    <>
        
        <div className="carousel-item">
          <img
            src={imageSource}
            alt="Slide "
            className="carousel-image"
          />
          <div className="carousel-text">
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        </div>
    </>
  );
}



export default NewEcoSystem;
