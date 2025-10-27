import * as React from "react";
import { useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Button, CircularProgress, Stack, Typography } from "@mui/material";
import LoginIcon from '@mui/icons-material/Login';
import KnowMoreButton from "../util/knowmorebutton";
import { URL_GB_COM } from "@/appcomponents/components/api/URL";

const pictureLocation='/webcomponents/img/gbcom/';

function GBCommunity() {


  
  return (
      <>
        <section id="about">
          <div className="container">

            <header className="section-header">
              <h3>The GoldBucks Community</h3>
              <Typography variant='subtitle1'  align="center"  sx={{ padding: "25px", backgroundColor: "#f0f0f0" }} >
              {
                  `GoldBucks is more than a platform; it’s a thriving, decentralized community where power and prosperity belong to everyone. 
                   Built on the principles of transparency, equality, and collective empowerment, GoldBucks eliminates the need for middlemen, 
                   placing control directly in the hands of its members. Here, decisions aren’t dictated by a central authority but are guided 
                   by the collective voice of our community.`
                }

              </Typography>

            </header>

            <div className="row about-cols">

              <div className="col-md-4 wow fadeInUp">
                <div className="about-col">
                  <div className="img">
                    <img src={`${pictureLocation}1.jpg`} alt="" className="img-fluid"/>
                    <div className="icon"><i className="ion-ios-eye-outline"></i></div>
                  </div>
                  <h2 className="title"><a href="#">Decentralized System</a></h2>
                  <p>
                    {
                      `GoldBucks is a decentralized community built on the robust foundation of blockchain technology. 
                      Every critical aspect, from plan performance tracking to reward distribution, is seamlessly managed on the blockchain and web3,
                      ensuring unmatched transparency and trust. Experience a community where fairness, accountability, 
                      and innovation drive growth and success for all members.`
                    }
                  </p>
                </div>
              </div>

              <div className="col-md-4 wow fadeInUp" data-wow-delay="0.1s">
                <div className="about-col">
                  <div className="img">
                    <img src={`${pictureLocation}2.jpg`} alt="" className="img-fluid"/>
                    <div className="icon"><i className="ion-ios-speedometer-outline"></i></div>
                  </div>
                  <h2 className="title"><a href="#">Instant Rewards</a></h2>
                  <p>
                    {
                      `At GoldBucks, instant rewards are at the heart of our community. All rewards are distributed automatically via smart contracts,
                       ensuring there’s no need for approvals, withdrawal requests, or manual interventions. 
                       Rewards are sent directly to your blockchain wallet, providing full transparency and control. 
                       Every member receives a secure blockchain wallet, fully owned and managed by them, ensuring your earnings 
                       are safe and accessible anytime. Experience the power of decentralized, hassle-free rewards with GoldBucks!`
                    }
                  </p>
                </div>
              </div>

              <div className="col-md-4 wow fadeInUp" data-wow-delay="0.2s">
                <div className="about-col">
                  <div className="img">
                    <img src={`${pictureLocation}3.jpg`} alt="" className="img-fluid"/>
                    <div className="icon"><i className="ion-ios-list-outline"></i></div>
                  </div>
                  <h2 className="title"><a href="#">Maximun Rewards Distribution</a></h2>
                  <p>
                  {
                      `At GoldBucks, we believe in empowering our members through fair and transparent incentivization. 
                      That’s why 98% of all community joinings and upgrades are redistributed back to the community. 
                      By rewarding member efforts and contributions, we foster growth, trust, and collaboration. Together, we build a stronger, 
                      more prosperous decentralized ecosystem for everyone.`
                    }
                  </p>
                </div>
              </div>



            </div>

            <Introbar/>
            <KnowMoreButton destinationlink={URL_GB_COM} newTab={'Y'}/>
          </div>
        </section>

      </>
  );
}

function Introbar() {

  const navigate = useNavigate();
  const [isLoading, setIsLoading] = React.useState(false);		
  const handleSubmit = async (e) => {
		e.preventDefault();
		
		setIsLoading(true);
		setTimeout(() => {
			navigate(URI_LOGIN);
      setIsLoading(false);
		}, 1000);


	};
	
	return (
		<>			
            <div className="row about-cols">

              <div className="col-md-12 wow fadeInUp">
                <div className="about-col">
                  <div className="img">
                    <img src={`${pictureLocation}intro.png`} alt="Introduction" className="img-fluid"/>                    
                  </div>
                  {/* <h2 className="title"><a href="#">Decentralized System</a></h2>
                  <p>
                    {
                      `GoldBucks is a decentralized community built on the robust foundation of blockchain technology. 
                      Every critical aspect, from plan performance tracking to reward distribution, is seamlessly managed on the blockchain and web3,
                      ensuring unmatched transparency and trust. Experience a community where fairness, accountability, 
                      and innovation drive growth and success for all members.`
                    }
                  </p> */}
                  
                </div>

              </div>





            </div>	
		</>
	);
}

export default GBCommunity;
