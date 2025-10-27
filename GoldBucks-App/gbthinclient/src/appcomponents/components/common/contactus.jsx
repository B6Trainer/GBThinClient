import React, { useState,useEffect } from 'react';
import {useSelector,useDispatch} from 'react-redux'

const compName='ContactUs';
const ContactUs = () => {
 
    const appSettingList=useSelector(state => state.appdataReducer.appSettingListSD);
    
    const [appSettingData, setAppSettingData] = useState({ });
    const saveFormData = ( name, value) => {
        console.log(`${compName}: Saving AppData form -- Name:'${name}' Value:'${value}' `);
        setAppSettingData((prevSelItem) => ({
        ...prevSelItem,[name]: value,
        })); 
    };

    const firstName='SITE_FIRST_NAME';
    const lastName='SITE_LAST_NAME';
    const shortFirstName='SITE_FIRST_NAME_SHORT';
    const shortLastName='SITE_LAST_NAME_SHORT';
    const supportEmail='SITE_SUPPORT_EMAIL';
    const supportPhone='SITE_SUPPORT_PHONE';

    const fetchData = async () => {

        if(Array.isArray(appSettingList)){
           
            appSettingList.map((listItem,index) => {
                    saveFormData(listItem.key,listItem.value);
                    }
            )
        }else{
            console.error(compName+": Unable to get the App data from cache");
        }
    }

    useEffect(() => {
        
        console.log(compName+": Use effect[appSettingList] initialising");
        fetchData();   
    
    }, [appSettingList]);
    

  return (
    <>
    {/* <!-- ContactUs Start --> */}
    <div className="container-fluid mt-5 pt-3">
        <div className="container">
            <div className="row">
                <div className="col-lg-8">
               
                    <h4 className="m-0 text-uppercase font-weight-bold">Contact Us For Any Queries</h4>
               
                    <div className="bg-white border border-top-0 p-4 mb-3">
                        <div className="mb-4">
                            <h6 className="text-uppercase font-weight-bold">Contact Info</h6>
                            
							<div className="mb-3">
                                <div className="d-flex align-items-center mb-2">
                                    <i className="fa fa-map-marker-alt text-primary mr-2"></i>
                                    <h6 className="font-weight-bold mb-0">Our Office</h6>
                                </div>
                                <p className="m-0">123 Street, New York, USA</p>
                            </div>
                            <div className="mb-3">
                                <div className="d-flex align-items-center mb-2">
                                    <i className="fa fa-envelope-open text-primary mr-2"></i>
                                    <h6 className="font-weight-bold mb-0">Email Us</h6>
                                </div>
                                <p className="m-0">{appSettingData?.[supportEmail]}</p>
                            </div>
                            <div className="mb-3">
                                <div className="d-flex align-items-center mb-2">
                                    <i className="fa fa-phone-alt text-primary mr-2"></i>
                                    <h6 className="font-weight-bold mb-0">Call Us</h6>
                                </div>
                                <p className="m-0">+012 345 6789</p>
                            </div>
                        </div>
                        <h6 className="text-uppercase font-weight-bold mb-3">Contact Us</h6>
                        <form>
                            <div className="form-row">
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <input type="text" className="form-control p-4" placeholder="Your Name" required="required"/>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <input type="email" className="form-control p-4" placeholder="Your Email" required="required"/>
                                    </div>
                                </div>
                            </div>
                            <div className="form-group">
                                <input type="text" className="form-control p-4" placeholder="Subject" required="required"/>
                            </div>
                            <div className="form-group">
                                <textarea className="form-control" rows="4" placeholder="Message" required="required"></textarea>
                            </div>
                            <div>
                                <button className="btn btn-primary font-weight-semi-bold px-4" style={{height: '50px'}}
                                    type="submit">Send Message</button>
                            </div>
                        </form>
                    </div>
                </div>
                <div className="col-lg-4">
                    {/* <!-- Social Follow Start --> */}

                   {/*  <!-- Social Follow End --> */}

                    {/* <!-- Newsletter Start --> */}
                    <div className="mb-3">
                        <div className="section-title mb-0">
                            <h4 className="m-0 text-uppercase font-weight-bold">Newsletter</h4>
                        </div>
                        <div className="bg-white text-center border border-top-0 p-3">
                            <p>Aliqu justo et labore at eirmod justo sea erat diam dolor diam vero kasd</p>
                            <div className="input-group mb-2" style={{width: '100%'}}>
                                <input type="text" className="form-control form-control-lg" placeholder="Your Email" />
                                <div className="input-group-append">
                                    <button className="btn btn-primary font-weight-bold px-3">Sign Up</button>
                                </div>
                            </div>
                            <small>Lorem ipsum dolor sit amet elit</small>
                        </div>
                    </div>
                    {/* <!-- Newsletter End --> */}
                </div>
            </div>
        </div>
    </div>
    {/* <!-- Contact End --> */}


    </>
  );
};

export default ContactUs;
