//Server matching patterns  - url
export const SIGNUP_URL = '/public/register';
export const SIGNIN_URL = '/public/authenticate';
export const TGM_SIGNIN_URL = '/public/tgmauthenticate';
export const REFRESH_TOKEN_URL = '/public/refreshtoken';
export const GEN_OTP = '/public/genotp';
export const GEN_VERIFY_EMAIL = '/public/genverifyemail';
export const RESET_PWD = '/public/resetpwd';
export const ACC_ACTIVATE = '/public/activate';


//General URL Unsecured
export const GET_APPPUBLIC_DATA = '/apppublic/getappdata';
export const CREATE_NODE = '/apppublic/createNode';
export const VALIDATE_JOINING = '/apppublic/validatejoining';
export const GET_PAYMENT_DETAILS = '/apppublic/getpaymentdetails';
export const VALIDATE_SPONSOR = '/apppublic/validatesponsor';
export const DL_PF_CONTENT = '/apppublic/downloadpfcontent';
export const GET_PB_PAYMENTS = '/apppublic/getallpayments';
export const GET_HP_IMAGE = '/apppublic/homemodalimage';
export const GET_EVENT_IMAGE = '/apppublic/geteventimage';
//export const REGISTER_ACCOUNT = '/apppublic/registeraccount';
//General URL Secured
export const GU_GET_GD = '/user/getappdata';

//User Management URL
export const LOGOUT_URL = '/user/logout';
export const CHANGE_ROLE_URL = '/user/updaterole';
export const CHANGE_PWD_URL = '/user/changepwd';
//export const PROFILE_UPDATE_URL = '/user/updateuserprofile';
export const REFRESH_URL = '/user/refreshprofile';
export const USER_GET_UPD = '/user/getupd';
export const USER_UPD_UPD = '/user/updateupd';
export const USER_UPD_UACC = '/user/updateuseracc';
export const USER_GET_UACC = '/user/getuseracc';
export const KYC_UPLOAD_URL = '/user/kycupload';
export const KYC_FILE_DL_URL = '/user/kycfileget';
export const KYC_LIST_GET_URL = '/user/kycfilelistget';
export const KYC_LIST_GETALL_URL = '/user/kyclistgetall';
export const KYC_UPDT_URL = '/user/kycupdate';
export const BANK_ACC_LIST_GET_URL = '/user/bankacclistget';
export const BANK_ACC_UPD_URL = '/user/bankaccupd';
export const CRYPTO_ACC_LIST_GET_URL = '/user/cryptoacclistget';
export const CRYPTO_ACC_UPD_URL = '/user/cryptoaccupd';


export const AD_GET_USER_LIST = '/user/adgetuserlist';
export const AD_UPD_USER_LIST = '/user/adupduserlist';
export const AD_UPD_USER_ROLE = '/user/adupduserrole';


//IMAI General URL Unsecured
export const PUB_IMAI_URL_PREFIX = '/imaipublic';
export const TS_PUBGET_PL = PUB_IMAI_URL_PREFIX+'/getpaylink';


//Wallet URL
export const IM_CRT_WALLET = '/imwl/crtwallet';
export const IM_IMP_WALLET = '/imwl/importwallet';
export const IM_UPD_WALLET = '/imwl/updatewallet';
export const IM_UPD_PRIMARYWALLET = '/imwl/changeprimarywallet';
export const IM_GET_PRIMARY_WALLET = '/imwl/getprimarywallet';
export const IM_GETLIST_WALLET = '/imwl/getwalletlist';
export const IM_GET_WALLET_DETAIL = '/imwl/getwalletdetails';
export const IM_TRANSFER_TOKEN = '/imwl/transfertoken';//used by external wallet
export const IM_TRANSACTION_DETAIL = '/imwl/gettxndetail';
export const IM_SEND_PRIVATE_KEY = '/imwl/sendprivatekey';
export const IM_TRANSFER_GBUSD = '/imwl/swapgbusd';
export const IM_TRANSFER_GB_TOKEN = '/imwl/transfergbtoken';
export const IM_TRANSACT_GOLD_TOKEN = '/imwl/transactgoldtoken';
export const IM_GENERATE_WL_TRANFER_OTP = '/imwl/gentransferotp';
export const IM_GET_GOLD_RATE = '/imwl/getgoldrate';

//Event Management URL
export const ETM_GET_EVENTS_LIST = '/etm/geteventslist';
export const ETM_GET_MY_EVENTS_LIST = '/etm/getmyeventslist';
export const ETM_GET_EVENT_DETAILS = '/etm/geteventdetails';
export const ETM_GET_EVENT_EDIT_DETAILS = '/etm/geteventeditdetails';
export const ETM_BOOK_ETM_TICKETS = '/etm/booketmticket';
export const ETM_GETMY_ETM_TICKETS = '/etm/getmyetmticket';
export const ETM_GETMYEVENT_ETM_TICKETS = '/etm/getmyeventtickets';
export const ETM_CREATE_ETM_EVENT = '/etm/createetmevent';
export const ETM_UPDATE_ETM_EVENT = '/etm/updateetmevent';
export const ETM_GET_BOOKING_DETAILS = '/etm/getbookingdetails';
export const ETM_UPDATE_EVENT_IMAGE = '/etm/updateeventimage';

//Matrix URL
export const MTX_ACTIVATE_WALLET = '/mtx/activatewallet';
export const MTX_CRT_NODE = '/mtx/crtnode';
export const MTX_GET_TREE = '/mtx/getmytree';
export const MTX_GET_GEN_TREE = '/mtx/getmygentree';
export const MTX_GET_NODE = '/mtx/getnode';
export const MTX_GET_WA_NODE_SUMMARY = '/mtx/getwanodesummary';
export const MTX_GET_NODE_SUMMARY = '/mtx/getnodesummary';
export const MTX_GET_NODE_EARNINGS = '/mtx/getnodeearnings';
export const MTX_GET_MYNODES = '/mtx/getmynodes';
export const MTX_ACTIVATE_NODE = '/mtx/activatenode';
export const MTX_TOPUP_NODE = '/mtx/topupnode';
export const MTX_APPROVE_TOKEN = '/mtx/approvetoken';
export const MTX_UPD_NODE = '/mtx/updatenode';
export const MTX_UPD_AUTOPILOT = '/mtx/updateautopilot';
export const MTX_GET_MYPAYMENTS = '/mtx/getmypayments';
export const MTX_GET_NODEPAYMENTS = '/mtx/getnodepayments';
export const MTX_GET_MYDIRECTS = '/mtx/getmydirects';
export const MTX_GET_MYAFFILIATES = '/mtx/getmyaffiliates';
export const MTX_GET_NEXTPARENTNODE = '/mtx/getnextnode';
export const MTX_GET_CLAIM_REWARD = '/mtx/claimreward';
export const MTX_GET_MARK_REWARD = '/mtx/markreward';
export const MTX_REDEEM_REWARD = '/mtx/redeemreward';
export const MTX_GET_REWARD_LIST = '/mtx/getclaimrewards';
export const MTX_GET_TEAM_LEVELS = '/mtx/getmyteamlevels';

// Gold Box Url
export const GBX_GET_GOLDBOX = '/gld/getgbox';
export const GBX_CRT_GBX = '/gld/crtgbox';
export const GBX_UPG_GBX = '/gld/upgradegbox';
export const GBX_UPD_AUTOPILOT = '/gld/updateautopilot';
export const GBX_GET_PAYMENTS = '/gld/getgboxpayments';
export const GBX_GET_EARNINGS = '/gld/getgboxearnings';

// Gold Box Url
export const GBXA_GET_FAILED_REWARDS = '/glda/getfailedrewards';
export const GBXA_RETRY_FAILED_REWARDS = '/glda/retryfailedrewards';

//Matrix Franchise Partner URL
export const MTX_GET_FP_COMNODES = '/mtxfp/getmycomnodes';
export const MTX_GET_SFP_NODES = '/mtxfp/getsfpnodes';
export const MTX_GET_SFP_REVENUE = '/mtxfp/getsfprevenue';
export const MTXFP_UPD_NODE = '/mtxfp/updatenode';
export const MTXFP_ACTIVATE_FPNODE = '/mtxfp/activatefpnode';

//Matrix Admin URL
export const MTX_GET_AD_DIRECTS = '/mtxa/getdirects';
export const MTX_GET_AD_PAYMENTS = '/mtxa/getwapayments';
export const MTX_GET_AD_NODEPAYMENTS = '/mtxa/getnodepayments';
export const MTX_AD_CRT_NODE = '/mtxa/crtnode';
export const MTX_AD_GET_TREE = '/mtxa/gettree';
export const MTX_AD_GET_NODE = '/mtxa/getnode';
export const MTX_AD_GET_ALL_NODES = '/mtxa/getallnodes';
export const MTX_AD_GET_NODES = '/mtxa/getnodes';
export const MTX_AD_ACTIVATE_NODE = '/mtxa/activatenode';
export const MTX_AD_TOPUP_NODE = '/mtxa/topupnode';
export const MTXA_GET_FAILED_REWARDS = '/mtxa/getfailedrewards';
export const MTXA_RETRY_FAILED_REWARDS = '/mtxa/retryfailedrewards';

//Matrix Manager URL
export const MTX_MG_GET_CLAIMS = '/mtxm/getrewardclaims';
export const MTX_MG_UPD_CLAIMS = '/mtxm/updrewardclaims';
export const MTX_MG_UPD_CLAIMS_LIST = '/mtxm/updrewardclaimslist';




//Matrix Public URL
export const MTX_GET_PB_PAYMENTS = '/mtxpublic/getallpayments';
export const MTX_GET_PB_NODE_SUMMARY = '/mtxpublic/getnodesummary';
export const MTX_GET_PB_NODE_EARNINGS = '/mtxpublic/getnodeearnings';
export const MTX_GET_PB_NODE_EARNINGS_LIST = '/mtxpublic/getnodeearningslist';
export const MTX_GET_PB_NODE_TEAM = '/mtxpublic/getnodeteam';
export const MTX_VALIDATE_SPONSOR_NODE = '/mtxpublic/validatesponsornode';
export const MTX_GET_PARENT_LEVELS = '/mtxpublic/getteamlevellist';

//Admin URL
export const AD_SM_UPD = '/adm/smupdate';
export const AD_SM_GET = '/adm/smget';
export const AD_GS_UPD = '/adm/gsupdate';
export const AD_GS_GET = '/adm/gsget';
export const AD_AP_UPD = '/adm/appupdate';
export const AD_AP_GET = '/adm/appget';
export const AD_WL_UPD = '/adm/wlupdate';
export const AD_WL_GET = '/adm/wlget';

//Manager URL
export const MAN_GET_GOLD_RATES = '/man/getgoldrates';
export const MAN_ADD_GOLD_RATE = '/man/addgoldrate';
export const MAN_PAUSE_GOLD_RATE = '/man/pausegoldrate';
export const MAN_GET_HP_IMAGES = '/man/gethpimages';
export const MAN_ADD_HP_IMAGE = '/man/addhpimage';
export const MAN_PAUSE_HP_IMAGE = '/man/pausehpimages';
export const MAN_DELETE_HP_IMAGE = '/man/deletehpimages';

//{***************************************************************}
//Frontend Navigation URIs
export const URI_HOME = '/';
export const URI_PB_DASHBOARD = '/pb/pbnodedb';
export const URI_PB_COMM_OVERVIEW = '/pb/comoverview';
export const URI_PB_DESWAP = '/pb/deswap';
export const URI_PB_ABOUTUS = '/pb/aboutus';
export const URI_PB_PORTFOLIO = '/pb/portfolio';
export const URI_PB_SERVICES = '/pb/services';
export const URI_PB_TESTIMONIALS = '/pb/testimonials';
export const URI_PB_CONTACTUS = '/pb/contactus';
export const URI_PB_GBCOM = '/pb/gbcommunity';
export const URI_PB_SMLIST = '/pb/smlist';

export const URI_DASHBOARD_HOME = '/dashboards/home';

export const URI_ALL_MEMBER_HOME = '/home/landing';
export const URI_COM_ACTIVATE = '/home/comactivate';

//Affiliates
export const URI_AFFILIATOR_HOME = '/afl/home';
export const URI_AFFILIATOR_NODES = '/afl/aflnodes';
export const URI_AFFILIATOR_EARNINGS = '/afl/myearnings';
export const URI_AFFILIATOR_DIRECTS = '/afl/mymemref';

//Franchisee
export const URI_MFP_HOME = '/mfp/home';
export const URI_MFP_NODES = '/mfp/mfpnodes';
export const URI_MFP_SFPNODES = '/mfp/sfpnodes';
export const URI_SFP_HOME = '/sfp/home';
export const URI_SFP_NODES = '/sfp/sfpnodes';
export const URI_SFP_COMNODES = '/sfp/fpcomnodes';
export const URI_MFP_COMNODES = '/mfp/fpcomnodes';
export const URI_SFP_REVENUE = '/sfp/revenue';
export const URI_MFP_REVENUE = '/mfp/revenue';

//Member Section
export const URI_MEMBER_HOME = '/bm/home';
export const URI_MEMBER_NODES = '/bm/nodes';



export const URI_MEMBER_EARNINGS = '/myreports/myearnings';
export const URI_MEMBER_DIRECTS = '/myarea/mydirects';
export const URI_MY_AFFILIATES = '/myarea/myaffiliates';

export const URI_DASHBOARD_ECOSYSTEM = '/dashboards/ecosystem';
export const URI_DASHBOARD_WALLCONNECT = '/dashboards/walletconnection';
export const URI_LOGIN = '/pages/login';
export const URI_GENOTP = '/pages/genotp';
export const URI_RESETPWD = '/pages/reset';
export const URI_ACTIVATE_ACCOUNT = '/pages/activate';
export const URI_JOIN = '/pages/join';
export const URI_JOIN_AFFLIATOR = '/pages/joinaffiliator';
export const URI_JOIN_FRANCHISEE = '/pages/joinsfp';
export const URI_PAYMENT = '/pages/payment';
export const URI_SIGNUP = '/pages/signup/simple';
export const URI_SIGNUP2 = '/pages/signup/simple/:sponsorid?';
export const URI_LOGOUT = '/pages/logout';
export const URI_UNAUTHORIZED = 'msg/unauthorized';
export const URI_ACCOUNT_SETTINGS = '/pages/settings';

export const URI_PROFILE = '/profile';
export const URI_WALLETS = '/wallets';
export const URI_TRANSACTIONS = '/transactions';
export const URI_WITHDRAW = '/withdraw';
export const URI_DEPOSIT = '/deposit';
export const URI_CONTACT = '/contact';

//Products
export const URI_PRD_LINKGEN = '/transfers/plservice';
export const URI_PRD_BULKTRANSFER = '/transfers/bulktransfer';
export const URI_PRD_TOKENCONVERTOR = '/transfers/conversion';

//EventManagement
export const URI_EVENTS_PAGE = '/etm/home';
export const URI_MY_EVENTS_PAGE = '/etm/myevents';
export const URI_ETM_EVENTDETAILS = '/etm/eventdetails';
export const URI_ETM_MY_TICKETS = '/etm/mytickets';
export const URI_CREATE_ETM_EVENT = '/etm/createetmevent';
export const URI_ETM_MY_TICKET_DETAIL = '/etm/ticketdetails';

//Admin
export const URI_W3_CONTROL_PANNEL = '/admin/w3controlpannel';
export const URI_IMUSD_CONTROL_PANNEL = '/admin/IMUSDManager';
export const URI_APP_SETTINGS = '/admin/appSettings';
export const URI_GET_FAILED_REWARDS = '/admin/failedrewards';
export const URI_GET_GBX_FAILED_REWARDS = '/admin/gbxfailedrewards';

//Manager 
export const URI_GET_GOLD_RATES = '/man/goldrates';
export const URI_ADD_GOLD_RATE = '/man/addgoldrate';
export const URI_HP_IMAGES = '/man/hpimages';

//Wallets
export const URI_MY_WALLETS = '/wallets/mywallets';
export const URI_ALL_WALLETS = '/wallets/allwallets';
export const URI_WL_SWAP = '/wallets/swap';


//Public Presentation URL
export const URL_GB_COM = 'https://www.canva.com/design/DAGYCEsr9QY/0GgyDLb335la6Wqz4JF_RA/view?utm_content=DAGYCEsr9QY&utm_campaign=designshare&utm_medium=link&utm_source=editor';
