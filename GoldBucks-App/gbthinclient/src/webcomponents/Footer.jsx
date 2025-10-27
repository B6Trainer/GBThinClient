import { useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { openSupportEmail, openTwitter, openInstagram, openLinkedIn, openFB, openTelegram ,openWhatsApp} from '@/utils/helpers/socialmediahelper';
import SlimFooter from './SlimFooter';
import { URI_PB_ABOUTUS, URI_PB_PORTFOLIO, URI_PB_SERVICES, URI_PB_TESTIMONIALS } from '@/appcomponents/components/api/URL';

function Footer() {
  
  const navigate = useNavigate();

  const gotoLink = async (link) => {

      setTimeout(() => {
        navigate(link);
      }, 100);


  }

  return (
      <>
  <footer id="footer">
    <div className="footer-top">
      <div className="container">
        <div className="row">

          <div className="col-lg-4 col-md-6 footer-info">
            <h3>GoldBucks</h3>
            <p>
              {
                `Join hands with GOLD BUCKS community. Specially curated for Gold lovers and unlock an unique opportunity to tap into a rapidly growing market with immense potential.`
              }
            </p>
          </div>

          <div className="col-lg-4 col-md-6 footer-links">
            <h4>Useful Links</h4>
            <ul>
              <li><i className="ion-ios-arrow-right"></i> <a href="#">Home</a></li>
              <li><i className="ion-ios-arrow-right"></i> <a onClick={()=>gotoLink(URI_PB_ABOUTUS)}>About us</a></li>
              <li><i className="ion-ios-arrow-right"></i> <a onClick={()=>gotoLink(URI_PB_SERVICES)}>Services</a></li>
              <li><i className="ion-ios-arrow-right"></i> <a onClick={()=>gotoLink(URI_PB_PORTFOLIO)}>Portfolio</a></li>
              <li><i className="ion-ios-arrow-right"></i> <a onClick={()=>gotoLink(URI_PB_TESTIMONIALS)}>Testimonials</a></li>

            </ul>
          </div>

          <div className="col-lg-4 col-md-6 footer-contact">
            <h4>Contact Us</h4>
          

              <div onClick={() => openWhatsApp()}>
              <i className="bi bi-whatsapp"> </i><strong>WhatsApp Community  </strong> <br/>
              </div>
              <br/>
              <strong>Email: </strong> support@mygoldbucks.com<br/>
              <br/>
          

            <div className="social-links">
              <a onClick={() => openTwitter()} className="twitter">
                <i className="bi bi-twitter"></i>
              </a>
              <a onClick={() => openFB()} className="facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a onClick={() => openInstagram()} className="instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a onClick={() => openTelegram()} className="telegram">
                <i className="bi bi-telegram"></i>
              </a>
              <a onClick={() => openLinkedIn()} className="linkedin">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>

          </div>


        </div>
      </div>
    </div>

          <SlimFooter/>
  </footer>
      </>
  );
}

export default Footer;
