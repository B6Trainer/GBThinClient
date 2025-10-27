import { v4 as uuid } from 'uuid';
// Icons
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import AssessmentIcon from '@mui/icons-material/Assessment';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import EventSeatIcon from '@mui/icons-material/EventSeat';

import {
	URI_ALL_WALLETS,
	URI_APP_SETTINGS,
	URI_DASHBOARD_ECOSYSTEM,
	URI_DASHBOARD_HOME,
	URI_DASHBOARD_WALLCONNECT,
	URI_EVENTS_PAGE,
	URI_HOME,
	URI_IMUSD_CONTROL_PANNEL,
	URI_PB_ABOUTUS,
	URI_PB_COMM_OVERVIEW,
	URI_PB_CONTACTUS,
	URI_PB_DASHBOARD,
	URI_PB_DESWAP,
	URI_PB_GBCOM,
	URI_PB_PORTFOLIO,
	URI_PB_SERVICES,
	URI_PB_SMLIST,
	URI_PB_TESTIMONIALS,
	URI_W3_CONTROL_PANNEL
} from '@/appcomponents/components/api/URL';



const MEMBER='BASIC_MEMBER'

const ADMIN='ADMIN'
const MANAGER='MANAGER'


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
		access: [MEMBER],
		href: URI_HOME,
	},

	// {
	// 	id: uuid(),
	// 	type: 'group',
	// 	title: 'About Us',
	// 	Icon: AssessmentIcon,
	// 	access: [MEMBER],
	// 	menuChildren: [
	// 		{
	// 			title: 'Vision & Mission',
	// 			href: URI_PB_ABOUTUS,
	// 		},
	// 		{
	// 			title: 'ServicesMy Wallet Payments',
	// 			href: URI_PB_SERVICES,
	// 		},
	// 		{
	// 			title: 'My Earnings',
	// 			href: '/myreports/myearnings',
	// 		},

	// 	],
	// },

	{
		id: uuid(),
		type: 'group',
		title: 'About Us',
		Icon: BarChartOutlinedIcon,
		access: [MEMBER],
		href: URI_PB_ABOUTUS,
	},

	{
		id: uuid(),
		type: 'group',
		title: 'Services',
		Icon: BarChartOutlinedIcon,
		access: [MEMBER],
		href: URI_PB_SERVICES,
	},

	{
		id: uuid(),
		type: 'group',
		title: 'GB Community',
		Icon: AssessmentIcon,
		access: [MEMBER],
		menuChildren: [
			{
				title: 'About the Community',
				href: URI_PB_GBCOM,
			},
			{
				title: 'Recent Events',
				href: URI_PB_COMM_OVERVIEW,
			},
			{
				title: 'Public Dashboard',
				href: URI_PB_DASHBOARD,
			},


		],
	},


	// {
	// 	id: uuid(),
	// 	type: 'group',
	// 	title: 'Public Dashboard',
	// 	Icon: AccountTreeIcon,
	// 	access: [MEMBER],
	// 	href: URI_PB_DASHBOARD
		
	// },

	// {
	// 	id: uuid(),
	// 	type: 'group',
	// 	title: 'Community Overview',
	// 	Icon: AccountTreeIcon,
	// 	access: [MEMBER],
	// 	href: URI_PB_COMM_OVERVIEW
		
	// },
	{
		id: uuid(),
		type: 'group',
		title: 'Portfolio',
		Icon: AccountTreeIcon,
		access: [MEMBER],
		href: URI_PB_PORTFOLIO
		
	},
	{
		id: uuid(),
		type: 'group',
		title: 'Testimonials',
		Icon: AccountTreeIcon,
		access: [MEMBER],
		href: URI_PB_TESTIMONIALS
		
	},

	{
		id: uuid(),
		type: 'group',
		title: 'Contact us',
		Icon: AssessmentIcon,
		access: [MEMBER],
		menuChildren: [
			{
				title: 'Write to us',
				href: URI_PB_CONTACTUS,
			},
			{
				title: 'Follow us',
				href: URI_PB_SMLIST,
			}

		],
	},


	// {
	// 	id: uuid(),
	// 	type: 'group',
	// 	title: 'My Reports',
	// 	Icon: AssessmentIcon,
	// 	access: [MEMBER],
	// 	menuChildren: [
	// 		{
	// 			title: 'My Node Payments',
	// 			href: '/myreports/nodepayments',
	// 		},
	// 		{
	// 			title: 'My Wallet Payments',
	// 			href: '/myreports/mypayments',
	// 		},
	// 		{
	// 			title: 'My Earnings',
	// 			href: '/myreports/myearnings',
	// 		},

	// 	],
	// },


];

export default NAV_LINKS_CONFIG;
