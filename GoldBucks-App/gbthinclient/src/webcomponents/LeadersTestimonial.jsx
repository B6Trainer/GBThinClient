import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const testimonials = [
    {
      id:1,
      picture: `2.png`,
      memberName: 'Mr. Shiva Kumar',
      location:'Tiruvannamalai',
      comment: `GoldBucks has exceeded all my expectations! It’s an amazing system with an excellent income plan that brings both happiness and financial growth. 
      I am incredibly grateful to be a part of this revolutionary community. Thank you, my GoldBucks, for creating such an incredible opportunity!`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I5NDIyNDg='
    },
    {
      id:2,
      picture: `4.png`,
      memberName: 'Mr. John G',
      location:'Chennai',
      comment: `Joining Gold Bucks  has been a game-changer for me. The support and training provided are exceptional, 
      and the community is incredibly empowering and evolving. I've not only grown my business but also built lasting relationships 
      with like-minded individuals. The potential for financial independence and personal growth is truly remarkable. 
      I highly recommend anyone looking to thrive into Gold Bucks and let us all be financially independent.  
Thank you for the Almighty & Team Gold Bucks`,

      memberLink: 'https://mygoldbucks.com/pages/join/R0I0NjU0MTQ='
    },

    {
      id:3,
      picture: `3.png`,
      memberName: 'Dr Yoganaathan G M',
      location:'Chennai',
      comment: `When I first discovered this platform, I was drawn to its unique features: 
      a joining cost of just 10 USDT, an earning potential of 10 millions, and a staggering 98% of packages distributed to the community itself! With no liability and a decentralized program, I know I have found a trustworthy and sustainable opportunity.`,

      memberLink: 'https://mygoldbucks.com/pages/join/R0IyMjY5NDE='
    },

    {
      id:4,
      picture: `5.png`,
      memberName: 'Mr. Kumaresan',
      location:'Chennai',
      comment: `What really blew my mind was the platform's technological strength! With the latest updates and a website built on a Web 3.0 platform, 
      I was impressed by their commitment to innovation. And with upcoming projects like a gaming platform, 
      bot trading, and their own native tokens, I know I am part of something futuristic and cutting-edge`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I5NDA1NDk='
    },

    {
      id:6,
      picture: `6.png`,
      memberName: 'Mr. Subramanian',
      location:'Tenkasi',
      comment: `I am amazed with the innovations that Gold Bucks into the project. Decentralised community rewards, decentralized blockchain rewards , AI assisted support.
       A simple and powerful business plan, where each community member has a potential to earn 11 Million and more, with just 10$ investment.`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I0NTc2MjE='
    },
    {
      id:7,
      picture: `7.png`,
      memberName: 'Mr. Venkatesh',
      location:'Chennai',
      comment: `Empowered, being a part of GoldBucks has been an empowering experience. 
      The decentralized system and fair rewards have given me complete control over my earnings and my future. 
      This is not just a platform—it’s a life-changing opportunity. I’m proud to be a member of this incredible community. Keep going, GoldBucks!`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0IyNDY2NjA='
    },

    {
      id:8,
      picture: `8.png`,
      memberName: 'Mr. Nehruram',
      location:'Chennai',
      comment: `GoldBucks is a Game-Changer! GoldBucks has transformed my life with its innovative and transparent system. 
      The instant rewards, excellent income plan, and the opportunity for financial freedom are unlike anything I’ve experienced before. 
      I’m thrilled to be part of a community that truly gives back. Thank you, GoldBucks, for this amazing journey!`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0IyOTA2MDQ='
    },

    {
      id:9,
      picture: `9.png`,
      memberName: 'Mr. Selvakumaran',
      location:'Walajapet',
      comment: `Joining GoldBucks was the best decision I’ve ever made. It’s not just a platform—it’s a real opportunity for financial freedom and time freedom.
       The plan is simple yet powerful; once you understand it, the possibilities are endless. I truly believe this is the path to becoming a billionaire. Thank you, GoldBucks, for opening the doors to a brighter future!`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I5NTc2OTQ='
    },

    {
      id:10,
      picture: `10.png`,
      memberName: 'Mrs. Revathy',
      location:'Ranipet District',
      comment: `Gold Bucks is an incredible project! I truly admire its 100% decentralized approach, blockchain wallet, Web 3, and AI technology.
       Starting with just $10, the earnings are absolutely remarkable.
        I am deeply grateful to the universe for presenting me with such a fantastic opportunity.`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0IwNTQ0ODY='
    },
    {
      id:11,
      picture: `11.png`,
      memberName: 'Mrs. Regina Mary',
      location:'Villupuram',
      comment: `I am truly amazed by this incredible project. It has a very futuristic approach, ensuring tremendous and sustainable growth. 
      I am excited about the new, expanding projects, and I’m confident this is going to be a game-changer in the near future. 
      At last, the universe has rightly guided me toward my destination.`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I5NzczMTI='
    },
    {
      id:12,
      picture: `12.png`,
      memberName: 'Mrs. Anushiya Jaraman',
      location:'Chennai',
      comment: `Gold Bucks has truly redefined the way I look at community-driven projects. The combination of decentralized rewards, 
      blockchain innovation, and AI-driven assistance is unparalleled. With just a small investment, the earning potential is staggering—an opportunity I’m proud to be a part of!`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I1OTM1Nzk='
    },
    {
      id:13,
      picture: `13.png`,
      memberName: 'Mr. M Murugan',
      location:'Madurai',
      comment: `Gold Bucks is a game-changer in the blockchain space. The business plan is straightforward yet so rewarding. 
      With a $10 start, the potential to earn millions is incredible. Their AI support and innovative approach make everything seamless. 
      I’m thrilled to be part of this journey.`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I2NTU2MTA='
    },
    {
      id:14,
      picture: `14.png`,
      memberName: 'Mr. A L Naryanan',
      location:'Madurai',
      comment: `Gold Bucks has exceeded all my expectations. The decentralized rewards, blockchain transparency, 
      and AI-powered support make it a standout platform. With a $10 investment, 
      the earning potential is incredible. It’s a journey worth taking!`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I5Njg5MzY='
    },
    {
      id:15,
      picture: `15.png`,
      memberName: 'Mrs. Usha Prakash',
      location:'Chennai',
      comment: `Gold Bucks has brought innovation, trust, and opportunity to the forefront of decentralized rewards. 
      The platform is simple yet extremely powerful. Investing $10 has never been more exciting, 
      with the possibility of earning life-changing rewards!`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I1OTA1NzM='
    },

    {
      id:16,
      picture: `16.png`,
      memberName: 'Mr. Joel',
      location:'Madurai',
      comment: `Joining Gold Bucks has been a truly empowering journey. The decentralized system puts control in my hands, 
      and the fair rewards have given me the confidence to build a brighter future. 
      This is more than a business—it’s a community that changes lives. Thank you, Gold Bucks!`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0IxOTgyMTA='
    },

    {
      id:17,
      picture: `17.png`,
      memberName: 'Mrs. Harshini',
      location:'Salem',
      comment: `Gold Bucks has redefined my outlook on financial independence. The decentralized system is transparent and rewarding,
       giving me full control over my earnings. This platform is a beacon of hope and opportunity.
        Proud to be a part of this revolutionary journey!`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0IzMDU4MjY='
    },

    {
      id:19,
      picture: `19.png`,
      memberName: 'Mr. Pandiarajan',
      location:'Madurai',
      comment: `Gold Bucks has given me the tools to take charge of my financial future. 
      The transparent and decentralized structure ensures fairness, while the rewards keep me motivated. 
      Being a part of this community has been a game-changer for me. Highly recommended!`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I0MTIyMDY='
    },
  
  ];
  

const testimonials2 = [
  {
    id: 1,
    name: "John Doe",
    image: "https://via.placeholder.com/150",
    comment: "This service was outstanding and exceeded my expectations!",
    link: "https://linkedin.com/in/johndoe",
  },
  {
    id: 2,
    name: "Jane Smith",
    image: "https://via.placeholder.com/150",
    comment: "A truly amazing experience working with this team.",
    link: "https://linkedin.com/in/janesmith",
  },
  {
    id: 3,
    name: "Michael Lee",
    image: "https://via.placeholder.com/150",
    comment: "Professional and dedicated service. Highly recommend!",
    link: "https://linkedin.com/in/michaellee",
  },
];
const pictureLocation=`/webcomponents/img/testimonial/`;

const LeadersTestimonial = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <section id="testimonials" className="section-bg wow fadeInUp">
    <div className="container">
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "20px" }}>
            <header className="section-header">
              <h3>What our Top Community Builders say</h3>
            </header>
      <Slider {...settings}>

            
            {testimonials.map((sliderData) => (
              <TestimonialCard sliderData={sliderData} key={sliderData.id}/>
              ))
            }
            

      </Slider>
    </div>
    </div>
    </section>
  );
};

function TestimonialCard(props) {

    const sliderData=props.sliderData;
    const memberName=sliderData.memberName;
    const location=sliderData.location;
    const comment=sliderData.comment;
    const memberLink=sliderData.memberLink;
    const picture= `${pictureLocation}${sliderData.picture}`;

    const openLink = (link) => {        
      window.open(link, '_blank');        
    };
  
    
    return (
        <>
                <div className="testimonial-item">
                  <img src={picture} className="testimonial-img" alt=""/>
                  <h3>{memberName}</h3>
                  <h4>{location}</h4>
                  <span>
                    <img src="/webcomponents/img/quote-sign-left.png" className="quote-sign-left" alt=""/>
                    {comment}
                    <img src="/webcomponents/img/quote-sign-right.png" className="quote-sign-right" alt=""/>
                  </span>
                  
                  <br/>
                    <a onClick={()=>openLink(memberLink)}>
                        <i className="bi bi-person-add">
                        <h3>{`Click here to Join My Team`}</h3>
                        </i>
                    </a>  
                </div>
        
  
        </>
    );
  }

export default LeadersTestimonial;
