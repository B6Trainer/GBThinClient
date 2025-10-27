import { useEffect } from 'react';
import { Stack } from "@mui/material";

function Team() {


  
  return (
      <>
        <section id="team">
          <div className="container">
            <div className="section-header wow fadeInUp">
              <h3>Team</h3>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque</p>
            </div>

            <div className="row">

              <div className="col-lg-3 col-md-6 wow fadeInUp">
                <Member image={`webcomponents/img/team-1.jpg` } name={`Walter White`} designation={`Chief Executive Officer`}/>               
              </div>

              <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                <Member image={`webcomponents/img/team-2.jpg` } name={`Sarah Peters`} designation={`Product Manager`}/>
                {/* <div className="member">
                  <img src="webcomponents/img/team-2.jpg" className="img-fluid" alt=""/>
                  <div className="member-info">
                    <div className="member-info-content">
                      <h4>Sarah Jhonson</h4>
                      <span>Product Manager</span>
                      <div className="social">
                        <a href=""><i className="fa fa-twitter"></i></a>                        
                        <a href=""><i className="fa fa-linkedin"></i></a>
                      </div>
                    </div>
                  </div>
                </div> */}
              </div>

              <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.2s">
                <Member image={`webcomponents/img/team-3.jpg` } name={`William Anderson`} designation={`CTO`}/>
                {/* <div className="member">
                  <img src="webcomponents/img/team-3.jpg" className="img-fluid" alt=""/>
                  <div className="member-info">
                    <div className="member-info-content">
                      <h4>William Anderson</h4>
                      <span>CTO</span>
                      <div className="social">
                        <a href=""><i className="fa fa-twitter"></i></a>
                        <a href=""><i className="fa fa-facebook"></i></a>
                        <a href=""><i className="fa fa-google-plus"></i></a>
                        <a href=""><i className="fa fa-linkedin"></i></a>
                      </div>
                    </div>
                  </div>
                </div> */}
              </div>

              <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                <Member image={`webcomponents/img/team-4.jpg` } name={`Amanda Jepson`} designation={`Accountant`}/>

              </div>

            </div>

          </div>
        </section>

      </>
  );
}

function Member(props) {

  const memberName=props.name;
  const designation=props.designation;
  const twitterLink=props.twitterLink;
  const linkedInLink=props.linkedInLink;
  const image= props.image;

  
  return (
      <>

        
        <div className="member">
          <img src={image} className="img-fluid" alt=""/>
          <div className="member-info">
            <div className="member-info-content">
              <h4>{memberName}</h4>
              <span>{designation}</span>
              <div className="social">
                <a href="#" className="twitter"><i className="bi bi-twitter"></i></a>                        
                <a href="#" className="linkedin"><i className="bi bi-linkedin"></i></a>
              </div>
            </div>
          </div>
        </div>
        
        {/* <section id="team">
          <div className="container">
            <div className="section-header wow fadeInUp">
              <h3>Team</h3>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque</p>
            </div>

            <div className="row">

              <div className="col-lg-3 col-md-6 wow fadeInUp">
                <div className="member">
                  <img src="webcomponents/img/team-1.jpg" className="img-fluid" alt=""/>
                  <div className="member-info">
                    <div className="member-info-content">
                      <h4>Walter White</h4>
                      <span>Chief Executive Officer</span>
                      <div className="social">
                        <a href=""><i className="fa fa-twitter"></i></a>
                        <a href=""><i className="fa fa-facebook"></i></a>
                        <a href=""><i className="fa fa-google-plus"></i></a>
                        <a href=""><i className="fa fa-linkedin"></i></a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                <div className="member">
                  <img src="webcomponents/img/team-2.jpg" className="img-fluid" alt=""/>
                  <div className="member-info">
                    <div className="member-info-content">
                      <h4>Sarah Jhonson</h4>
                      <span>Product Manager</span>
                      <div className="social">
                        <a href=""><i className="fa fa-twitter"></i></a>                        
                        <a href=""><i className="fa fa-linkedin"></i></a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.2s">
                <div className="member">
                  <img src="webcomponents/img/team-3.jpg" className="img-fluid" alt=""/>
                  <div className="member-info">
                    <div className="member-info-content">
                      <h4>William Anderson</h4>
                      <span>CTO</span>
                      <div className="social">
                        <a href=""><i className="fa fa-twitter"></i></a>
                        <a href=""><i className="fa fa-facebook"></i></a>
                        <a href=""><i className="fa fa-google-plus"></i></a>
                        <a href=""><i className="fa fa-linkedin"></i></a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                <div className="member">
                  <img src="webcomponents/img/team-4.jpg" className="img-fluid" alt=""/>
                  <div className="member-info">
                    <div className="member-info-content">
                      <h4>Amanda Jepson</h4>
                      <span>Accountant</span>
                      <div className="social">
                        <a href=""><i className="fa fa-twitter"></i></a>
                        <a href=""><i className="fa fa-facebook"></i></a>
                        <a href=""><i className="fa fa-google-plus"></i></a>
                        <a href=""><i className="fa fa-linkedin"></i></a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section> */}

      </>
  );
}

export default Team;
