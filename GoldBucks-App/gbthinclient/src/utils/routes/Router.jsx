import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import withLazyLoadably from '@hocs/withLazyLoadably';
import ScrollToTopOnRouteChange from '@hocs/withScrollTopOnRouteChange';

import MainLayout from '@basecomponents/layouts/mainLayout';
import MinimalLayout from '@basecomponents/layouts/minimalLayout';

import { CONFIG_ROLES } from '@/appcomponents/components/common/config';
import RequireAuth from '@/appcomponents/components/common/requireauth';
import AdNodesList from '@/appcomponents/components/pages/adnodeslist';


import DBPubIndex from '@/appcomponents/components/pages/public/dashboard/dbpubindex';
import CommunityPageIndex from '@/appcomponents/components/pages/public/homepage3/components/communitysection/CommunityPageIndex';

import SwapControlPanel from '@/appcomponents/components/pages/swap/SwapControlPanel';
import UserList from '@/appcomponents/components/pages/userlist';
import AllWallets from '@/appcomponents/components/pages/wallet/allwallets';
import AppSettings from '@/appcomponents/components/signalsroom/admin/appsettings';
import AdPaymentsHome from '@/appcomponents/components/signalsroom/admin/planadmin/adpaymentshome';
import AdRewardClaimsHome from '@/appcomponents/components/signalsroom/admin/planadmin/adrewardclaimshome';
import Web3ControlPanel from '@/appcomponents/components/signalsroom/admin/web3admin/Web3ControlPanel';
import MyDirectsHome from '@/appcomponents/components/signalsroom/matrix/mydirectshome';
import MyEarningsHome from '@/appcomponents/components/signalsroom/matrix/myearningshome';
import MyLevelsHome from '@/appcomponents/components/signalsroom/matrix/mylevelshome';
import MyPaymentsHome from '@/appcomponents/components/signalsroom/matrix/mypaymentshome';
import NodePaymentsHome from '@/appcomponents/components/signalsroom/matrix/nodepaymentshome';
import ParentLevelsHome from '@/appcomponents/components/signalsroom/matrix/parentlevelshome';
import PerformanceOverview from '@/appcomponents/components/signalsroom/matrix/PerformanceOverview';
import GBHomeLayout from '@/components2/layouts/gblayout1/gbhomelayout';
import GBMinimalLayout from '@/components2/layouts/gblayout1/gbminimallayout';
import DBLandingPage from '@/pages/dashboardsPages/dashboard1/DBLandingPage';
import Page404 from '@/pages/errorPages/404';
import AccountEmailActivation from '@/pages/signupPages/accountemailactivation';
import GTHome from '@/appcomponents/components/pages/geneology/GThome';
import Dashboard2 from '@/pages/dashboardsPages/dashboard2';
import TgmLoginScreen from '@/appcomponents/components/user/tgmloginscreen';
import JoinAffiliator from '@/appcomponents/components/pages/public/joinaffiliator';
import AllMemberHome from '@/appcomponents/components/common/allmemberhome';
import AffiliatorNodes from '@/appcomponents/components/pages/matrix/affiliatornodes';
import ComActivationHome from '@/appcomponents/components/pages/matrix/comactivationhome';
import MemberHome from '@/appcomponents/components/pages/db/home/members/memberhome';
import AffiliatesHome from '@/appcomponents/components/pages/db/home/affiliates/affiliateshome';
import MyAffiliatesHome from '@/appcomponents/components/signalsroom/matrix/myaffiliateshome';
import JoinMFP from '@/appcomponents/components/pages/public/joinmfp';
import MFPHome from '@/appcomponents/components/pages/db/home/mfp/mfphome';
import MFPNodes from '@/appcomponents/components/pages/matrix/mfp/mfpnodes';
import JoinSFP from '@/appcomponents/components/pages/public/joinsfp';
import SFPNodes from '@/appcomponents/components/pages/matrix/sfp/sfpnodes';
import SFPHome from '@/appcomponents/components/pages/db/home/sfp/sfphome';
import SFPComNodesHome from '@/appcomponents/components/signalsroom/matrix/sfp/SfpComNodesHome';
import SFPNodesHome from '@/appcomponents/components/pages/matrix/mfp/SFPNodesHome';
import MFPComNodesHome from '@/appcomponents/components/signalsroom/matrix/mfp/MFPComNodesHome';
import SFPRevenueHome from '@/appcomponents/components/signalsroom/matrix/sfp/SfpRevenueHome';
import MFPRevenueHome from '@/appcomponents/components/signalsroom/matrix/mfp/MFPRevenueHome';
import WebPageIndex from '@/webcomponents/WebPageIndex';
import WebPageHome from '@/webcomponents/WebPageHome';
import AboutUs from '@/webcomponents/AboutUs';
import Services from '@/webcomponents/Services';
import Portfolio from '@/webcomponents/Portfolio';
import ContactUs from '@/webcomponents/ContactUs';
import Testimonials from '@/webcomponents/Testimonials';
import LeadersTestimonial from '@/webcomponents/LeadersTestimonial';
import GBCommunity from '@/webcomponents/community/GBCommunity';
import SocialMediaList from '@/webcomponents/socialmedialist';
import GBEvents from '@/webcomponents/events/GBEvents';
import PBNodeDashboard from '@/webcomponents/gbcomdb/pbnodedashboard';
import FailedRewardsList from '@/appcomponents/components/signalsroom/admin/planadmin/FailedRewardsList';
import EventsPage from '@/appcomponents/components/pages/eventmanagement/EventsPage';
import EventDetails from '@/appcomponents/components/pages/eventmanagement/EventDetails';
import BookedTickets from '@/appcomponents/components/pages/eventmanagement/BookedTickets';
import MyTicketsHome from '@/appcomponents/components/pages/eventmanagement/myticketshome';
import EventForm from '@/appcomponents/components/pages/eventmanagement/EventForm';
import TicketDetails from '@/appcomponents/components/pages/eventmanagement/ticketdetails';
import MyEventsPage from '@/appcomponents/components/pages/eventmanagement/MyEventsPage';
import GoldRatesList from '@/appcomponents/components/pages/manager/GoldRatesList';
import FailedGoldPlanRewards from '@/appcomponents/components/signalsroom/admin/planadmin/FailedGoldPlanRewards';
import ManageHPImages from '@/appcomponents/components/pages/manager/ManageHPImages';


const HomePageIndex = withLazyLoadably(lazy(() => import('@/appcomponents/components/pages/public/homepage3/HomePageIndex')));
const DBEcoSystemPage = withLazyLoadably(lazy(() => import('@/pages/dashboardsPages/dashboard1/DBEcoSystemPage')));
const DBCommunityPage = withLazyLoadably(lazy(() => import('@/pages/dashboardsPages/dashboard1/DBcommunityview')));

const LoginPage = withLazyLoadably(lazy(() => import('@/pages/loginPages/login')));
const MatrixRewards = withLazyLoadably(lazy(() => import('@/appcomponents/components/signalsroom/matrix/matrixrewards')));

const JoinCommunity = withLazyLoadably(lazy(() => import('@/appcomponents/components/pages/public/joincommunity')));
const LoginNewPage = withLazyLoadably(lazy(() => import('@appcomponents/user/loginscreen')));
const ResetPwdPage = withLazyLoadably(lazy(() => import('@/pages/resetpwd/resetpwd')));
const AccountActivationPage = withLazyLoadably(lazy(() => import('@/pages/signupPages/accountactivation')));
const LogoutPage = withLazyLoadably(lazy(() => import('@/pages/loginPages/logout')));
const LoginSimplePage = withLazyLoadably(lazy(() => import('@/pages/loginPages/loginSimple')));
const LoginSplitPage = withLazyLoadably(lazy(() => import('@/pages/loginPages/loginSplit')));
const SignupSplitPage = withLazyLoadably(lazy(() => import('@/pages/signupPages/signupSplit')));
const SignupSimplePage = withLazyLoadably(lazy(() => import('@/pages/signupPages/signupSimple')));
const SignupPage = withLazyLoadably(lazy(() => import('@/pages/signupPages/signup')));
const Page403 = withLazyLoadably(lazy(() => import('@/pages/errorPages/403')));
const Page500 = withLazyLoadably(lazy(() => import('@/pages/errorPages/500')));
const Page503 = withLazyLoadably(lazy(() => import('@/pages/errorPages/503')));
const Page505 = withLazyLoadably(lazy(() => import('@/pages/errorPages/505')));

const EditProfilePage = withLazyLoadably(lazy(() => import('@/pages/editProfile')));
const NotificationsPage = withLazyLoadably(lazy(() => import('@/pages/notificationsPage')));
const WIPPage = withLazyLoadably(lazy(() => import('@/pages/wip')));

const MyNodes = withLazyLoadably(lazy(() => import('@appcomponents/pages/matrix/mynodes')));
const AdDirectsHome = withLazyLoadably(lazy(() => import('@appcomponents/signalsroom/admin/planadmin/addirectshome')));
const KYCHomeAd = withLazyLoadably(lazy(() => import('@/pages/adminpages/KYCHomeAd')));
//Admin Pages
const IMUSDControlPanel = withLazyLoadably(lazy(() => import('@/appcomponents/components/signalsroom/admin/web3admin/IMUSD/IMUSDControlPanel')));


function Router() {
	return (
		<BrowserRouter basename="/">
								{/* <ErrorBoundary> */}
			<ScrollToTopOnRouteChange>

				<Routes>
					{/* Public routes */}

					<Route path="/" element={<WebPageIndex />}>
						{/* <Route index element={<HomePageIndex/>} />	 */}
						<Route index element={<WebPageHome/>} />	
						<Route path="pb/">							
							<Route path="publicdashboard" element={<DBPubIndex />} />
							<Route path="pbnodedb" element={<PBNodeDashboard />} />
							<Route path="comoverview" element={<CommunityPageIndex />} />
							<Route path="aboutus" element={<AboutUs />} />
							<Route path="services" element={<Services />} />
							<Route path="portfolio" element={<Portfolio />} />	
							<Route path="contactus" element={<ContactUs />} />
							<Route path="testimonials" element={<LeadersTestimonial />} />
							<Route path="gbcommunity" element={<GBCommunity />} />	
							<Route path="smlist" element={<SocialMediaList />} />
							<Route path="gbevents" element={<GBEvents />} />							
						</Route>										
					</Route>

					<Route path="/" element={<GBHomeLayout />}>
						<Route index element={<HomePageIndex/>} />	
						{/* <Route index element={<WebPageIndex/>} />	 */}
						{/* <Route path="pb/">
							<Route path="oldhp" element={<HomePageIndex />} />
							<Route path="publicdashboard" element={<DBPubIndex />} />
							<Route path="comoverview" element={<CommunityPageIndex />} />
							<Route path="deswap" element={<SwapControlPanel />} /> 
						
							
						</Route>					 */}
					</Route>
					<Route path="/" element={<MinimalLayout />}>

						<Route path="pages/">
							<Route path="login" element={<LoginNewPage />} />
							<Route path="tgmlogin/:deeplinkkey" element={<TgmLoginScreen />} />
							<Route path="reset" element={<ResetPwdPage />} />															
							<Route path="activate/:verifycode" element={<AccountEmailActivation/>} />
							<Route path="join/:sponsornode" element={<JoinCommunity/>} />	
							<Route path="join" element={<JoinCommunity/>} />				
							<Route path="joinaffiliator/:sponsornode" element={<JoinAffiliator/>} />
							<Route path="joinmfp/:sponsornode" element={<JoinMFP/>} />				
							<Route path="joinsfp/:sponsornode" element={<JoinSFP/>} />	
							{/* <Route path="signup/simple" element={<SignupSimplePage />} /> */}
							{/* <Route path="signup/simple/:sponsorid" element={<SignupSimplePage />} /> */}
							
						</Route>
					</Route>





					{/* Protected routes */}

					<Route element={<RequireAuth allowedRoles={[CONFIG_ROLES.ROLE_ALL_MEMBER,CONFIG_ROLES.ROLE_BASIC_MEMBER]} />}>
						<Route path="home/" element={<MainLayout />}>
							<Route path="landing" element={<AllMemberHome />} />
							<Route path="comactivate" element={<ComActivationHome />} />												
						</Route>
					</Route>
					

					<Route element={<RequireAuth allowedRoles={[CONFIG_ROLES.ROLE_ALL_MEMBER,CONFIG_ROLES.ROLE_BASIC_MEMBER]} />}>

						<Route path="/" element={<MainLayout />}>
							<Route index element={<MyNodes />} />

							{/* 'ADMIN','BASIC_MEMBER','FINANCE','MANAGER','MATRIX','SS_PROVIDER','SS_SUBSCRIBER','TRADE','USER','ALL_MEMBER','MFP','SFP','AFFILIATOR' */}
							
							<Route path="wallets/">									
								<Route path="allwallets" element={<AllWallets />} />														
							</Route>
							
							<Route path="nodes/">									
								<Route path="mynodes" element={<MyNodes />} />														
							</Route>

							<Route path="etm/">									
								<Route path="home" element={<EventsPage />} />
								<Route path="eventdetails" element={<EventDetails />} />
								<Route path="myevents" element={<MyEventsPage />} />
								<Route path="mytickets" element={<MyTicketsHome />} />
								<Route path="createetmevent" element={<EventForm />} />
								<Route path="ticketdetails" element={<TicketDetails />} />
							</Route>
							

							<Route path="pages/">
								<Route path="settings" element={<EditProfilePage />} />
								<Route path="logout" element={<LogoutPage />} />
								<Route path="notifications" element={<NotificationsPage />} />
								<Route path="error/">
									<Route path="404" element={<Page404 />} />
									<Route path="403" element={<Page403 />} />
									<Route path="500" element={<Page500 />} />
									<Route path="503" element={<Page503 />} />
									<Route path="505" element={<Page505 />} />
								</Route>
							</Route>
						</Route>

					</Route>

					<Route element={<RequireAuth allowedRoles={[CONFIG_ROLES.ROLE_AFFILIATOR]} />}>

						<Route path="/" element={<MainLayout />}>
							<Route index element={<DBLandingPage />} />

							<Route path="afl/">
									<Route path="home" element={<AffiliatesHome />} />
								</Route>
							<Route path="afl/">
								<Route path="aflnodes" element={<AffiliatorNodes />} />	
								<Route path="gtree" element={<GTHome/>} />					
							</Route>

							<Route path="afl/">																
									<Route path="myearnings" element={<MyEarningsHome />} />	
									<Route path="mymemref" element={<MyDirectsHome />} />															
							</Route>


						</Route>

					</Route>

					<Route element={<RequireAuth allowedRoles={[CONFIG_ROLES.ROLE_MFP]} />}>

						<Route path="/" element={<MainLayout />}>
							<Route index element={<DBLandingPage />} />

							<Route path="mfp/">
								<Route path="home" element={<MFPHome />} />								
								<Route path="mfpnodes" element={<MFPNodes />} />
								<Route path="sfpnodes" element={<SFPNodesHome />} />	
								<Route path="gtree" element={<GTHome/>} />																			
								<Route path="myearnings" element={<MyEarningsHome />} />	
								<Route path="fpcomnodes" element={<MFPComNodesHome />} />	
								<Route path="revenue" element={<MFPRevenueHome />} />														
							</Route>


						</Route>

					</Route>

					<Route element={<RequireAuth allowedRoles={[CONFIG_ROLES.ROLE_SFP]} />}>

					<Route path="/" element={<MainLayout />}>
						<Route index element={<DBLandingPage />} />

						<Route path="sfp/">
							<Route path="home" element={<SFPHome />} />								
							<Route path="sfpnodes" element={<SFPNodes />} />	
							<Route path="fpcomnodes" element={<SFPComNodesHome/>} />																			
							<Route path="myearnings" element={<MyEarningsHome />} />
							<Route path="revenue" element={<SFPRevenueHome />} />	
							
						</Route>


					</Route>

					</Route>

					<Route element={<RequireAuth allowedRoles={[CONFIG_ROLES.ROLE_BASIC_MEMBER]} />}>

						<Route path="/" element={<MainLayout />}>
							<Route index element={<MyNodes />} />


							<Route path="bm/">
								<Route path="home" element={<MemberHome />} />
								<Route path="nodes" element={<MyNodes />} />

								<Route path="ecosystem" element={<DBEcoSystemPage />} />
								<Route path="dbhome2" element={<Dashboard2 />} />
							</Route>

							
							<Route path="wallets/">									
								<Route path="allwallets" element={<AllWallets />} />			
								<Route path="swap" element={<SwapControlPanel />} />				
							</Route>

							<Route path="myarea/">
								<Route path="mynodes" element={<MyNodes />} />
								<Route path="mydirects" element={<MyDirectsHome />} />
								<Route path="myaffiliates" element={<MyAffiliatesHome />} />
								<Route path="myteam" element={<MyLevelsHome/>} />	
								<Route path="gtree" element={<GTHome/>} />
								{/* <Route path="myrewards" element={<MyRewardsHome/>} />	 */}
								<Route path="rewards" element={<MatrixRewards/>} />		
								<Route path="parentlevel" element={<ParentLevelsHome/>} />																	
							</Route>

							
							<Route path="myreports/">
								<Route path="nodepayments" element={<NodePaymentsHome />} />
								<Route path="mypayments" element={<MyPaymentsHome />} />
								<Route path="myearnings" element={<MyEarningsHome />} />	
								<Route path="myperformance" element={<PerformanceOverview />} />							
							</Route>

						</Route>

					</Route>

					<Route element={<RequireAuth allowedRoles={[CONFIG_ROLES.ROLE_ADMIN]} />}>

						<Route path="/" element={<MainLayout />}>
							<Route index element={<DBLandingPage />} />
														
							<Route path="admin/">
								<Route path="clientlist" element={<UserList />} />
								<Route path="kyclist" element={<KYCHomeAd/>} />
								<Route path="plandirects" element={<AdDirectsHome />} />
								<Route path="planpayments" element={<AdPaymentsHome />} />
								<Route path="w3controlpannel" element={<Web3ControlPanel />} />
								<Route path="IMUSDManager" element={<IMUSDControlPanel />} />
								<Route path="appSettings" element={<AppSettings/>} />
								<Route path="failedrewards" element={<FailedRewardsList/>} />
								<Route path="gbxfailedrewards" element={<FailedGoldPlanRewards/>} />
								
								<Route path="allnodes" element={<AdNodesList />} />
								<Route path="plandirects" element={<AdDirectsHome />} />
								<Route path="planpayments" element={<AdPaymentsHome />} />
								<Route path="rewardsclaim" element={<AdRewardClaimsHome />} />
							</Route>


						</Route>

					</Route>

					<Route element={<RequireAuth allowedRoles={[CONFIG_ROLES.ROLE_MANAGER]} />}>

						<Route path="/" element={<MainLayout />}>
							<Route index element={<DBLandingPage />} />

						
							<Route path="man/">								
								<Route path="goldrates" element={<GoldRatesList/>} />
								<Route path="hpimages" element={<ManageHPImages/>} />
							</Route>


						</Route>

					</Route>





					<Route path="/" element={<MainLayout container={false} pb={false} />}>
						<Route path="pages/">
							<Route path="wip" element={<WIPPage />} />
						</Route>
						<Route path="msg/">
							<Route path="unauthorized" element={<Page403 />} />
						</Route>
						
					</Route>

					<Route path="*" element={<Page404 />} />
				</Routes>
			</ScrollToTopOnRouteChange>
			{/* </ErrorBoundary> */}
		</BrowserRouter>
	);
}

export default Router;
