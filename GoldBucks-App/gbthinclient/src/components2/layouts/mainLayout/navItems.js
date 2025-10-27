import { v4 as uuid } from 'uuid';
// Icons
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import AssessmentIcon from '@mui/icons-material/Assessment';
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import PaletteOutlinedIcon from '@mui/icons-material/PaletteOutlined';

import { URI_APP_SETTINGS, URI_DASHBOARD_HOME, URI_DASHBOARD_ECOSYSTEM, URI_DASHBOARD_WALLCONNECT, 
	URI_IMUSD_CONTROL_PANNEL, URI_PRD_BULKTRANSFER, URI_PRD_LINKGEN, URI_PRD_TOKENCONVERTOR, 
	URI_W3_CONTROL_PANNEL, URI_MY_WALLETS, URI_ALL_WALLETS, 
	URI_WL_SWAP,
	URI_MY_AFFILIATES,
	URI_MEMBER_DIRECTS,
	URI_MFP_NODES,
	URI_SFP_NODES,
	URI_SFP_COMNODES,
	URI_MFP_SFPNODES,
	URI_MFP_COMNODES,
	URI_SFP_REVENUE,
	URI_MFP_REVENUE,URI_GET_FAILED_REWARDS,
	URI_EVENTS_PAGE,
	URI_ETM_MY_TICKETS,
	URI_CREATE_ETM_EVENT,
	URI_MY_EVENTS_PAGE,
	URI_ADD_GOLD_RATE,
	URI_GET_GOLD_RATES,
	URI_GET_GBX_FAILED_REWARDS,
	URI_HP_IMAGES} from '@/appcomponents/components/api/URL';



const BASIC_MEMBER='BASIC_MEMBER'
const ALL_MEMBER='ALL_MEMBER'
const ADMIN='ADMIN'
const MANAGER='MANAGER'
const AFFILIATOR='AFFILIATOR'
const MFP='MFP'
const SFP='SFP'


/**
 * @example
 * {
 *	id: number,
 *	type: "group" | "item",
 *	title: string,
 *	Icon: NodeElement
 *	menuChildren?: {title: string, href: string}[]
 *  menuMinWidth?: number
 * }
 */

const NAV_LINKS_CONFIG = [
	{
		id: uuid(),
		type: 'group',
		title: 'Home',
		Icon: BarChartOutlinedIcon,
		access: [BASIC_MEMBER,ALL_MEMBER],
		href: '/home/landing',

	},

	{
		id: uuid(),
		type: 'group',
		title: 'Nodes',
		Icon: BarChartOutlinedIcon,
		access: [BASIC_MEMBER],
		href: '/nodes/mynodes',
	},

	{
		id: uuid(),
		type: 'group',
		title: 'Affiliator Nodes',
		Icon: BarChartOutlinedIcon,
		access: [AFFILIATOR],
		href: '/afl/aflnodes',
	},


	{
		id: uuid(),
		type: 'group',
		title: 'Wallets',
		Icon: BarChartOutlinedIcon,
		access: [BASIC_MEMBER,ALL_MEMBER],
		menuChildren: [

			{
				title: 'All Wallets',
				href: URI_ALL_WALLETS,
			},
			// {
			// 	title: 'Decentralized Swap',
			// 	href: URI_WL_SWAP,
			// },


		],
	},

	{
		id: uuid(),
		type: 'group',
		title: 'My Network',
		Icon: AccountTreeIcon,
		access: [BASIC_MEMBER],
		menuChildren: [
			// {
			// 	title: 'My Nodes',
			// 	href: '/myarea/mynodes',
			// },
			{
				title: 'My Directs',
				href: URI_MEMBER_DIRECTS,
			},
			{
				title: 'My Affiliates',
				href: URI_MY_AFFILIATES,
			},
			{
				title: 'My Team',
				href: '/myarea/myteam',
			},
			{
				title: 'Team Levels',
				href: '/myarea/parentlevel',
			},
			{
				title: 'Genealogy',
				href: '/myarea/gtree',
			},
			// {
			// 	title: 'My Rewards',
			// 	href: '/myarea/myrewards',
			// },
			// {
			// 	title: 'Browse Rewards',
			// 	href: '/myarea/rewards',
			// },


		],
	},

	{
		id: uuid(),
		type: 'group',
		title: 'Events',
		Icon: AssessmentIcon,
		access: [ALL_MEMBER,BASIC_MEMBER],
		menuChildren: [
			{
				title: 'All Events',
				href: URI_EVENTS_PAGE,
			},
			{
				title: 'My Tickets',
				href: URI_ETM_MY_TICKETS,
			},
			,
			{
				title: 'Create Event',
				href: URI_CREATE_ETM_EVENT,
			},
			{
				title: 'My Events',
				href: URI_MY_EVENTS_PAGE,
			},

		],
	},

	{
		id: uuid(),
		type: 'group',
		title: 'My Reports',
		Icon: AssessmentIcon,
		access: [BASIC_MEMBER],
		menuChildren: [
			{
				title: 'My Node Payments',
				href: '/myreports/nodepayments',
			},
			{
				title: 'My Wallet Payments',
				href: '/myreports/mypayments',
			},
			{
				title: 'My Earnings',
				href: '/myreports/myearnings',
			},

		],
	},

	{
		id: uuid(),
		type: 'group',
		title: 'Admin',
		Icon: AdminPanelSettingsIcon,
		access: [ADMIN],
		menuChildren: [
			{
				title: 'Client list',
				href: '/admin/clientlist',
			},

			{
				title: 'KYC list',
				href: '/admin/kyclist',
			},

			{
				title: 'Web3 Control Pannel',
				href: URI_W3_CONTROL_PANNEL,
			},
			{
				title: 'IMUSD Control Pannel',
				href: URI_IMUSD_CONTROL_PANNEL,
			},
			{
				title: 'Application Settings',
				href: URI_APP_SETTINGS,
			},
			{
				title: 'Failed Rewards',
				href: URI_GET_FAILED_REWARDS,
			},
			{
				title: 'Gold Box Failed Rewards',
				href: URI_GET_GBX_FAILED_REWARDS,
			},

			{
				title: 'All Nodes',
				href: '/admin/allnodes',
			},
			{
				title: 'Plan Directs',
				href: '/admin/plandirects',
			},
			{
				title: 'Plan Payments',
				href: '/admin/planpayments',
			},

		],
	},


	{
		id: uuid(),
		type: 'group',
		title: 'Manager',
		Icon: EventSeatIcon,
		access: [MANAGER],
		menuChildren: [

			{
				title: 'Gold Rate',
				href: URI_GET_GOLD_RATES,
			},

			{
				title: 'Home Page Images',
				href: URI_HP_IMAGES,
			},

		],
	},

	
	{
		id: uuid(),
		type: 'group',
		title: 'WIP',
		Icon: AdminPanelSettingsIcon,
		access: [ADMIN],
		menuChildren: [
			{
				title: 'My Performance',
				href: '/myreports/myperformce',
			},

			
			{
				title: 'Application Settings',
				href: URI_APP_SETTINGS,
			},

			{
				title: 'Tree View',
				href: '/myarea/treeview',
			},



		],
	},


	// {
	// 	id: uuid(),
	// 	type: 'group',
	// 	title: 'Wallets',
	// 	Icon: BarChartOutlinedIcon,
	// 	access: [ALL_MEMBER],
	// 	menuChildren: [

	// 		{
	// 			title: 'Wallets',
	// 			href: URI_ALL_WALLETS,
	// 		},

	// 	],
	// },



	{
		id: uuid(),
		type: 'group',
		title: 'Reports',
		Icon: EventSeatIcon,
		access: [AFFILIATOR],
		menuChildren: [

			{
				title: 'My Earnings',
				href: '/afl/myearnings',
			},
			{
				title: 'Member Referrals',
				href: '/afl/mymemref',
			},

		],
	},

	{
		id: uuid(),
		type: 'group',
		title: 'MFP Nodes',
		Icon: BarChartOutlinedIcon,
		access: [MFP],
		href: URI_MFP_NODES,
	},


	{
		id: uuid(),
		type: 'group',
		title: 'Reports',
		Icon: EventSeatIcon,
		access: [MFP],
		menuChildren: [

			{
				title: 'Sub Franchicee',
				href: URI_MFP_SFPNODES,
			},
			{
				title: 'Franchisee Nodes',
				href: URI_MFP_COMNODES,
			},
			{
				title: 'Revenue History',
				href: URI_MFP_REVENUE,
			},

		],
	},

	{
		id: uuid(),
		type: 'group',
		title: 'Franchisee',
		Icon: EventSeatIcon,
		access: [SFP],
		menuChildren: [

			{
				title: 'My FP Node',
				href: URI_SFP_NODES,
			},
			// {
			// 	title: 'Earnings',
			// 	href: '/sfp/myearnings',
			// },
			{
				title: 'All Nodes',
				href: URI_SFP_COMNODES,
			},
			{
				title: 'Revenue History',
				href: URI_SFP_REVENUE,
			},
			

		],
	},


	// {
	// 	id: uuid(),
	// 	type: 'item',
	// 	title: 'Perfil',
	// 	Icon: AccountCircleOutlinedIcon,
	// 	href: '/profile',
	// },
];

export default NAV_LINKS_CONFIG;
