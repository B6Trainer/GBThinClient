import { useEffect } from 'react';
import { Stack } from "@mui/material";

const pictureLocation=`/webcomponents/img/testimonial/`;

function Testimonials() {


  const slidercontent = [
    {
      id:1,
      picture: `2.png`,
      memberName: 'Mr. Shiva Kumar',
      location:'Vellore',
      comment: 'Very wonderful system, Iam very happy and an excellent income plan. Thank you my Gold Bucks',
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

      memberLink: 'https://mygoldbucks.com/pages/join/R0I0NjU0MTQ='
    },

    {
      id:4,
      picture: `5.png`,
      memberName: 'Mr. Kumaresan',
      location:'Chennai',
      comment: `What really blew my mind was the platform's technological strength! With the latest updates and a website built on a Web 3.0 platform, 
      I was impressed by their commitment to innovation. And with upcoming projects like a gaming platform, 
      bot trading, and their own native tokens, I know I am part of something futuristic and cutting-edge`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I0NjU0MTQ='
    },

    {
      id:5,
      picture: `6.png`,
      memberName: 'Mr. Subramanian',
      location:'Tenkasi',
      comment: `I am amazed with the innovations that Gold Bucks into the project. Decentralised community rewards, decentralized blockchain rewards , AI assisted support.
       A simple and powerful business plan, where each community member has a potential to earn 11 Million and more, with just 10$ investment.`,
      memberLink: 'https://mygoldbucks.com/pages/join/R0I0NjU0MTQ='
    },


  
  ];
  
  return (
      <>
        <section id="testimonials" className="section-bg wow fadeInUp">
          <div className="container">

            <header className="section-header">
              <h3>What our Top Community Builders say</h3>
            </header>

            <div className="owl-carousel testimonials-carousel">

            {slidercontent.map((sliderData) => (
              <TestimonialCard sliderData={sliderData} key={sliderData.id}/>
              ))
            }


            </div>

          </div>
        </section>
      </>
  );
}

function TestimonialCard(props) {

  const sliderData=props.sliderData;
  const memberName=sliderData.memberName;
  const location=sliderData.location;
  const comment=sliderData.comment;
  const memberLink=sliderData.memberLink;
  const picture= `${pictureLocation}${sliderData.picture}`;
  
  
  return (
      <>
              <div className="testimonial-item">
                <img src={picture} className="testimonial-img" alt=""/>
                <h3>{memberName}</h3>
                <h4>{location}</h4>
                <p>
                  <img src="/webcomponents/img/quote-sign-left.png" className="quote-sign-left" alt=""/>
                  {comment}
                  <img src="/webcomponents/img/quote-sign-right.png" className="quote-sign-right" alt=""/>
                </p>
                
                <a href={memberLink}><i className="bi bi-person-add"><h3>{`Click here to Join My Team`}</h3></i></a>  
              </div>
      

      </>
  );
}

export default Testimonials;
