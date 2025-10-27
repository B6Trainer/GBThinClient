import React, {useRef, useState, useEffect} from 'react';

import SocialMediaSetting from './socialmediasetting.jsx';
import GeneralSetting from './generalsettings.jsx';
import AppSettings from './appsettings.jsx';
import WalletSettings from './walletsettings.jsx';
import { ArrowClockwise, ChevronDoubleDown, ChevronDoubleUp} from 'react-bootstrap-icons'

const compName='SiteSetting';
const SiteSetting = () => {
  

  const dataStructure=[
    {name:'smstatus', header:'Social Media' , component:<SocialMediaSetting/>},
    {name:'gsstatus', header:'General Settings' , component:<GeneralSetting/>},
    {name:'appstatus', header:'Application Settings' , component:<AppSettings/>},
    {name:'walletstatus', header:'Wallet Settings' , component:<WalletSettings/>}
  ]
  const [status, setStatus] = useState({smstatus:false,
                                            gsstatus:false,
                                            appstatus:false,
                                            walletstatus:false
                                          });

  const toggleExpand = async (name) => {      
    var exitingStatus=status[name] 

    console.log(`${compName}: Toggling Formdata -- Name:'${name}' Value:'${!exitingStatus}' `);
    setStatus((prevStatus) => ({
    ...prevStatus,[name]: !exitingStatus,
    })); 

  };

  return (
    <>
      <div className="container-fluid pt-5 mb-3">
         
          {dataStructure.map((listItem,index) => (

            <div className="row" key={index}>
              <div className="col-lg-12">
                  
                    <div className="d-flex justify-content-between align-items-right" onClick={() => toggleExpand(listItem.name)}>
                          <div className="d-flex"><h4>{listItem.header}</h4></div>
                          <div className="d-flex"> 
                          <h4><ChevronDoubleDown /></h4>
                          </div>
                    </div>
                  
                    {status[listItem.name] && 
                      <>                            
                        {listItem.component}
                      </>
                    }

                  <hr/>

              </div>
            </div>

          ))
          }

      </div>          


    </>
  );
};

export default SiteSetting;
