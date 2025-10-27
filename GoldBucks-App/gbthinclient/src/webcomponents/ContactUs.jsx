import { useEffect } from 'react';
import { Stack } from "@mui/material";
import { openSupportEmail, openTwitter, openInstagram, openLinkedIn, openFB, openTelegram ,openWhatsApp} from '@/utils/helpers/socialmediahelper';


function ContactUs() {

  // const {openSupportEmail,openTwitter,openInstagram,
  //   openLinkedIn,openFB,openTelegram} = SocialMediaHelper();

    
  
  return (
      <>
        <section id="contact" className="section-bg wow fadeInUp">
          <div className="container">

            <div className="section-header">
              <h3>Contact Us</h3>
              <p>Click on the below communication channel to connect with us.</p>
            </div>

            <div className="row contact-info">

              <div className="col-md-4">
                <div className="contact-address" onClick={() => openTelegram()}>
                  {/* <i className="ion-ios-location-outline"></i> */}
                  <i className="bi bi-telegram"></i>
                  <h3>Telegram Community</h3>
                  <p>@ goldbucksgroup</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="contact-phone" onClick={() => openWhatsApp()}>
                  <i className="bi bi-whatsapp"></i>
                  <h3>Whatsapp</h3>
                  <p>Gold Bucks Community</p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="contact-email">
                  <i className="bi bi-envelope"></i>
                  <h3>Email</h3>
                  <p><a href="mailto:support@mygoldbucks.com">support@mygoldbucks.com</a></p>
                </div>
              </div>

            </div>

            {/* <div>
              <p>Please fill the below form and we shall connect back to you shortly.</p>
            </div>

            <div className="form">
              <div id="sendmessage">Your message has been sent. Thank you!</div>
              <div id="errormessage"></div>
              <form action="" method="post" role="form" className="contactForm">
                <div className="form-row">
                  <div className="form-group col-md-6">
                    <input type="text" name="name" className="form-control" id="name" placeholder="Your Name" data-rule="minlen:4" data-msg="Please enter at least 4 chars" />
                    <div className="validation"></div>
                  </div>
                  <div className="form-group col-md-6">
                    <input type="email" className="form-control" name="email" id="email" placeholder="Your Email" data-rule="email" data-msg="Please enter a valid email" />
                    <div className="validation"></div>
                  </div>
                </div>
                <div className="form-group">
                  <input type="text" className="form-control" name="subject" id="subject" placeholder="Subject" data-rule="minlen:4" data-msg="Please enter at least 8 chars of subject" />
                  <div className="validation"></div>
                </div>
                <div className="form-group">
                  <textarea className="form-control" name="message" rows="5" data-rule="required" data-msg="Please write something for us" placeholder="Message"></textarea>
                  <div className="validation"></div>
                </div>
                <div className="text-center"><button type="submit">Send Message</button></div>
              </form>
            </div> */}

          </div>
        </section>
      </>
  );
}

export default ContactUs;
