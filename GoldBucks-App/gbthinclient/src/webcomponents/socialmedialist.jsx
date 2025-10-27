import { useEffect } from 'react';
import { Stack } from "@mui/material";
import { discordLink, fbLink, instaLink, linkedInLink, telegramLink, twitterLink, whatsappLink, youtubeLink } from '@/utils/helpers/socialmediahelper';

function SocialMediaList() {
  
  const slidercontent = [
    {
      id:1,
      icon: `bi bi-telegram`,
      mediaName: 'Telegram Community',      
      desc: 'Join our telegram community to know live updates and discus with other members',
      link: telegramLink
    },
    {
      id:2,
      icon: "bi bi-whatsapp",
      mediaName: 'Whatsapp Community',      
      desc: 'Join our Whatsapp community to know live updates and discus with other members',
      link: whatsappLink
    },

    {
      id:3,      
      icon: "bi bi-linkedin",
      mediaName: 'Linked In',      
      desc: 'Connect to our official Linked in page to receive official company updates',
      link: linkedInLink
    },
  
  ];

  const followcontent = [
    {
      id:1,
      icon: `bi bi-facebook`,
      mediaName: 'FaceBook',      
      desc: 'Follow our FB page, like comment and look back for all contents',
      link: fbLink
    },
    {
      id:2,
      icon: "bi bi-instagram",
      mediaName: 'Instagram',      
      desc: 'Follow our Insta page, like, comment, follow and look back for all contents',
      link: instaLink
    },

    {
      id:3,      
      icon: "bi bi-youtube",
      mediaName: 'YouTube',      
      desc: 'Follow our youtube channel to know about our products, user manuals and promotional contents',
      link: youtubeLink
    },
  
  ];



  return (
      <>
                <header className="section-header wow fadeInUp">
                  <h3>Our Social Media</h3>
                  <p>Follow our social media to be connected and updated. Click on the below social media handlers and get connected with GoldBucks</p>
                </header>
            
                <h3 >Connect with us</h3>
                <section id="featured-services">
                  <div className="container">

                  </div>
                  <div className="container">

                    <div className="row">

                    {slidercontent.map((sliderData) => (
                      <Socialbox sliderData={sliderData} key={sliderData.id}/>
                      ))
                    }
                      

                    </div>
                  </div>
                </section>

                    <br/>
                <h3 >Follow us</h3>
                <section id="featured-services">
                  <div className="container">

                  </div>
                  <div className="container">

                    <div className="row">

                    {followcontent.map((sliderData) => (
                      <Socialbox sliderData={sliderData} key={sliderData.id}/>
                      ))
                    }
                      

                    </div>
                  </div>
                </section>

      </>
  );
}

function Socialbox(props){
  const sliderData=props.sliderData;
  const id=sliderData.id;
  const mediaName=sliderData.mediaName;
  const icon=sliderData.icon;
  const desc=sliderData.desc;
  const link=sliderData.link;
  const bgstyle=((id % 2 === 0))?"col-lg-4 box box-bg":"col-lg-4 box";

  const openLink = () => {        
    window.open(link, '_blank');        
  };

  return (
    <>
        <div className={bgstyle} onClick={()=>openLink()}>
          <i className={icon}></i>
          <h4 className="title"><a >{mediaName}</a></h4>
          <p className="description">{desc}</p>
        </div> 
    </>
 
 
   )
}

export default SocialMediaList;
