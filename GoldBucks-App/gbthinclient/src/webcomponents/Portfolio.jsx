import PublicAPI from '@/appcomponents/components/api/publicapi';
import ToastDisplay from '@/appcomponents/components/common/toastdisplay';
import { ERROR_TOAST, SUCCESS_TOAST } from '@/appcomponents/components/utils/constants';
import { SUCCESS_CODE } from '@/appcomponents/components/utils/errorcodes';
import WaitingOverlay from '@/utils/elements/WaitingOverlay';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const allGroup='filter-all';
const communityGroup='filter-com';
const affiliateGroup='filter-afl';
const zaraAIGroup='filter-zai';



const compName='Portfolio: '
function Portfolio() {
  
  const pfContentList=useSelector(state => state.appdataReducer.pfContentListSD);
  const [gbcontent, setGbcontent] = useState(pfContentList);

  const [activeFilter, setActiveFilter] = useState(allGroup);
  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };


  
  const [toggleMessage, setToggleMessage] = useState(false);
	const [toastMessage, setToastMessage] = useState('');
	const [variant, setVariant] = useState('');
  	
	const displayToastMessage = (variant, message) => {
    if(variant !== null){
      setVariant(variant);
      setToastMessage(message);
    }else{
      setVariant(null);
      setToastMessage(null);
    }

	  setToggleMessage(!toggleMessage);
	};



  

  const fetchData = async () => {    
    setGbcontent(pfContentList);
  }
  
  useEffect(() => {    
    
    console.log(compName+": Use effect[pfContentList] initialising",pfContentList);    
    fetchData();

  }, [pfContentList]);


  
  return (
      <>
        {/* {console.log(compName+'Portfolio rendering ',gbcontent)} */}
		    <ToastDisplay toggleMessage={toggleMessage} toastMessage={toastMessage} variant={variant}/>
        <section id="portfolio"  className="section-bg" >
          <div className="container">

            <header className="section-header">
              <h3 className="section-title">Gold Bucks Porfolio</h3>
            </header>

            <div className="row">
              <div className="col-lg-12">
              <ul id="portfolio-flters">
                <li
                  data-filter="*"
                  className={activeFilter === allGroup ? "filter-active" : ""}
                  onClick={() => handleFilterChange(allGroup)}
                >
                  All
                </li>
                <li
                  data-filter=".communityGroup"
                  className={activeFilter === communityGroup ? "filter-active" : ""}
                  onClick={() => handleFilterChange(communityGroup)}
                >
                  Community
                </li>
                <li
                  data-filter=".affiliateGroup"
                  className={activeFilter === affiliateGroup ? "filter-active" : ""}
                  onClick={() => handleFilterChange(affiliateGroup)}
                >
                  Affiliate
                </li>
                <li
                  data-filter=".zaraAIGroup"
                  className={activeFilter === zaraAIGroup ? "filter-active" : ""}
                  onClick={() => handleFilterChange(zaraAIGroup)}
                >
                  Zara AI
                </li>
              </ul>
              </div>
            </div>

            <div className="row portfolio-container">


                  {gbcontent instanceof Array  && gbcontent?.map((sliderData) => (
                      <ContentBox sliderData={sliderData} key={sliderData.id} 
                        displayToastMessage={displayToastMessage} selectedFilter={activeFilter}/>
                      ))
                    }

              {/* <div className="col-lg-4 col-md-6 portfolio-item filter-promo wow fadeInUp">
                <div className="portfolio-wrap">
                  <figure>
                    <img src="/webcomponents/img/portfolio/app1.jpg" className="img-fluid" alt=""/>
                    <a href="/webcomponents/img/portfolio/app1.jpg" data-lightbox="portfolio" data-title="Promo 1" className="link-preview" title="Preview">
                    <i className="ion ion-eye"></i></a>
                    <a href="#" className="link-details" title="More Details">
                      <i className="ion ion-android-open"></i></a>
                  </figure>

                  <div className="portfolio-info">
                    <h4><a href="#">Promotion 1</a></h4>
                    <p>Promotions</p>
                  </div>
                </div>
              </div> */}
{/* 
              <div className="col-lg-4 col-md-6 portfolio-item filter-com wow fadeInUp">
                <div className="portfolio-wrap">
                  <figure>
                    <img src="/webcomponents/img/portfolio/app1.jpg" className="img-fluid" alt=""/>
                    <a href="/webcomponents/img/portfolio/app1.jpg" data-lightbox="portfolio" data-title="App 1" className="link-preview" title="Preview"><i className="ion ion-eye"></i></a>
                    <a href="#" className="link-details" title="More Details"><i className="ion ion-android-open"></i></a>
                  </figure>

                  <div className="portfolio-info">
                    <h4><a href="#">App 1</a></h4>
                    <p>App</p>
                  </div>
                </div>
              </div> */}

              {/* <div className="col-lg-4 col-md-6 portfolio-item filter-web wow fadeInUp" data-wow-delay="0.1s">
                <div className="portfolio-wrap">
                  <figure>
                    <img src="/webcomponents/img/portfolio/web3.jpg" className="img-fluid" alt=""/>
                    <a href="/webcomponents/img/portfolio/web3.jpg" className="link-preview" data-lightbox="portfolio" data-title="Web 3" title="Preview"><i className="ion ion-eye"></i></a>
                    <a href="#" className="link-details" title="More Details"><i className="ion ion-android-open"></i></a>
                  </figure>

                  <div className="portfolio-info">
                    <h4><a href="#">Web 3</a></h4>
                    <p>Web</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 portfolio-item filter-com wow fadeInUp" data-wow-delay="0.2s">
                <div className="portfolio-wrap">
                  <figure>
                    <img src="/webcomponents/img/portfolio/app2.jpg" className="img-fluid" alt=""/>
                    <a href="/webcomponents/img/portfolio/app2.jpg" className="link-preview" data-lightbox="portfolio" data-title="App 2" title="Preview"><i className="ion ion-eye"></i></a>
                    <a href="#" className="link-details" title="More Details"><i className="ion ion-android-open"></i></a>
                  </figure>

                  <div className="portfolio-info">
                    <h4><a href="#">App 2</a></h4>
                    <p>App</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 portfolio-item filter-card wow fadeInUp">
                <div className="portfolio-wrap">
                  <figure>
                    <img src="/webcomponents/img/portfolio/card2.jpg" className="img-fluid" alt=""/>
                    <a href="/webcomponents/img/portfolio/card2.jpg" className="link-preview" data-lightbox="portfolio" data-title="Card 2" title="Preview"><i className="ion ion-eye"></i></a>
                    <a href="#" className="link-details" title="More Details"><i className="ion ion-android-open"></i></a>
                  </figure>

                  <div className="portfolio-info">
                    <h4><a href="#">Card 2</a></h4>
                    <p>Card</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 portfolio-item filter-web wow fadeInUp" data-wow-delay="0.1s">
                <div className="portfolio-wrap">
                  <figure>
                    <img src="/webcomponents/img/portfolio/web2.jpg" className="img-fluid" alt=""/>
                    <a href="/webcomponents/img/portfolio/web2.jpg" className="link-preview" data-lightbox="portfolio" data-title="Web 2" title="Preview"><i className="ion ion-eye"></i></a>
                    <a href="#" className="link-details" title="More Details"><i className="ion ion-android-open"></i></a>
                  </figure>

                  <div className="portfolio-info">
                    <h4><a href="#">Web 2</a></h4>
                    <p>Web</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 portfolio-item filter-com wow fadeInUp" data-wow-delay="0.2s">
                <div className="portfolio-wrap">
                  <figure>
                    <img src="/webcomponents/img/portfolio/app3.jpg" className="img-fluid" alt=""/>
                    <a href="/webcomponents/img/portfolio/app3.jpg" className="link-preview" data-lightbox="portfolio" data-title="App 3" title="Preview"><i className="ion ion-eye"></i></a>
                    <a href="#" className="link-details" title="More Details"><i className="ion ion-android-open"></i></a>
                  </figure>

                  <div className="portfolio-info">
                    <h4><a href="#">App 3</a></h4>
                    <p>App</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 portfolio-item filter-card wow fadeInUp">
                <div className="portfolio-wrap">
                  <figure>
                    <img src="/webcomponents/img/portfolio/card1.jpg" className="img-fluid" alt=""/>
                    <a href="/webcomponents/img/portfolio/card1.jpg" className="link-preview" data-lightbox="portfolio" data-title="Card 1" title="Preview"><i className="ion ion-eye"></i></a>
                    <a href="#" className="link-details" title="More Details"><i className="ion ion-android-open"></i></a>
                  </figure>

                  <div className="portfolio-info">
                    <h4><a href="#">Card 1</a></h4>
                    <p>Card</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 portfolio-item filter-card wow fadeInUp" data-wow-delay="0.1s">
                <div className="portfolio-wrap">
                  <figure>
                    <img src="/webcomponents/img/portfolio/card3.jpg" className="img-fluid" alt=""/>
                    <a href="/webcomponents/img/portfolio/card3.jpg" className="link-preview" data-lightbox="portfolio" data-title="Card 3" title="Preview"><i className="ion ion-eye"></i></a>
                    <a href="#" className="link-details" title="More Details"><i className="ion ion-android-open"></i></a>
                  </figure>

                  <div className="portfolio-info">
                    <h4><a href="#">Card 3</a></h4>
                    <p>Card</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6 portfolio-item filter-web wow fadeInUp" data-wow-delay="0.2s">
                <div className="portfolio-wrap">
                  <figure>
                    <img src="/webcomponents/img/portfolio/web1.jpg" className="img-fluid" alt=""/>
                    <a href="/webcomponents/img/portfolio/web1.jpg" className="link-preview" data-lightbox="portfolio" data-title="Web 1" title="Preview"><i className="ion ion-eye"></i></a>
                    <a href="#" className="link-details" title="More Details"><i className="ion ion-android-open"></i></a>
                  </figure>

                  <div className="portfolio-info">
                    <h4><a href="#">Web 1</a></h4>
                    <p>Web</p>
                  </div>
                </div>
              </div> */}

            </div>

          </div>
        </section>

      </>
  );
}



function ContentBox(props){
  const sliderData=props.sliderData;
  const displayToastMessage=props.displayToastMessage;
  const selectedFilter=props.selectedFilter;

  const id=sliderData.id;
  const contentName=sliderData.content_name;  
  const contentDesc=sliderData.content_desc;
  const contentGroup=sliderData.content_group;
  const fileName=sliderData.file_name;
  const picture=sliderData.picture;
  const link=sliderData.online_link;
  const bgstyle=((id % 2 === 0))?"col-lg-4 box box-bg":"col-lg-4 box";

  const pictureLocation="/webcomponents/img/portfolio/";
  const pictureSource=`${pictureLocation}${picture}`;

  let filterStatus=(selectedFilter === allGroup)?true:(selectedFilter === contentGroup);
  

  const style=`col-lg-4 col-md-6 portfolio-item ${contentGroup} wow fadeInUp`;

  const [isLoading, setIsloading] = useState(false);
  const {downloadPFfile} = PublicAPI();

  const openLink = () => {        
    window.open(link, '_blank');        
  };

  const downloadLink = async (fileName) => {
      
      if (fileName==='' || fileName === null) {
          alert('Please select a file.');
          return;
      }

      setIsloading(true);
      const reqFormData = {
                                                       
          file_name: fileName
        };

      try {

          const responsedata = await downloadPFfile( reqFormData);

          if( responsedata.responseCode === SUCCESS_CODE){                
              displayToastMessage(SUCCESS_TOAST,"File downloaded sucessfully.");   
              console.info('File Downloaded successfully:', responsedata.responseMessage);   

          }else{              
              displayToastMessage(ERROR_TOAST,"Error downloading file.");
          }
          
          
      } catch (error) {
          console.error('Error downloading file:', error);
          setErrorMessage('Error downloading file. Please try again.');
      }

      setIsloading(false);
  };


  return (
    <>
    {console.log('Content box rendering ',sliderData,filterStatus,selectedFilter)}
    
      {
          filterStatus &&
          <div className={style} data-wow-delay="0.2s">
            <WaitingOverlay loading={isLoading}>
            <div className="portfolio-wrap">

            <figure>
              <img src={pictureSource} className="img-fluid" alt=""/>
              {/* <a onClick={()=>downloadLink(fileName)} className="link-preview" data-lightbox="portfolio" data-title="Web 1" title="Download">
                <i className="bi bi-download"></i>
              </a> */}
              <a onClick={()=>openLink(link)} className="link-details" title="View Online">
                <i className="ion ion-android-open"></i>
              </a>
            </figure>

            <div className="portfolio-info">
              <h5>{contentName}</h5>
              <p>{contentDesc}</p>
            </div>
            </div>
            </WaitingOverlay>
          </div>
      }
    
    </>
 
 
   )
}

export default Portfolio;
