import getPalette from './palette';
import typography from './typography';
import { alpha } from '@mui/material/styles';

// Define your gradient to reuse across the theme
const buttongradientBackground = 'linear-gradient(135deg, rgba(0, 0, 0, 0.75) 0%, rgba(255, 215, 0, 0.75) 50%)';
const buttongradientHoverBackground = 'linear-gradient(135deg, rgba(255, 215, 0, 0.75) 50%, rgba(0, 0, 0, 0.75) 100%)';

const gradientBackground = 'linear-gradient(135deg, rgba(0, 0, 0, 0.75) 0%, rgba(255, 215, 0, 0.75) 60%)';
const revgradientBackground = 'linear-gradient(135deg, rgba(255, 215, 0, 0.75) 0%, rgba(0, 0, 0, 0.75) 100%)';

const getComponentStyleOverride = (mode) => ({
	MuiButton: {
		styleOverrides: {
			root: {
				background: getPalette(mode)?.background.paper,
				backdropFilter: 'blur(10px)',
				borderRadius: '10px',
				border: '1px solid rgba(255, 255, 255, 0.3)',
				boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
				color: getPalette(mode)?.text.primary,
				'&:hover': {
					background: buttongradientHoverBackground,
				},
			},
		},
	},

	MuiAppbar: {
		styleOverrides: {
			root: {
				background: getPalette(mode)?.background.default,
				backdropFilter: 'blur(10px)',
				borderRadius: '1px',
				border: '1px solid rgba(255, 255, 255, 0.3)',
				boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
				color: 'white',
				'&:hover': {
					background: getPalette(mode)?.background.default,
				},
			},
		},
	},

	MuiSvgIcon: {
		styleOverrides: {
			root: {
				color: getPalette(mode)?.icon,
				'&:hover': {
					background: gradientBackground,
					color: 'white',
				},
			},
		},
	},
	MuiPaper: {
		styleOverrides: {
			root: {
				background: getPalette(mode)?.background.paper,
				backdropFilter: 'blur(10px)',
				borderRadius: '10px',
				border: '1px solid rgba(255, 255, 255, 0.3)',
				boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
				color: 'white',
				'&:hover': {
					background: getPalette(mode)?.background.hover,
				},
			},
			elevation: {
				backgroundImage: 'none',
			},
		},
		defaultProps: {
			elevation: 26,
			variant: 'outlinedElevation',
		},
		variants: [
			{
				props: {
					variant: 'outlinedElevation',
				},
				style: ({ ownerState, theme }) => ({
					boxShadow: theme.shadows[ownerState.elevation],
					border: `1px solid ${getPalette(mode)?.border}`,
					color: 'black'
				}),
			},
		],
	},
	MuiCard: {
		variants: [
			{
				props: {
					type: 'none',
				},
				style: {
					padding: 0,
				},
			},
			{
				props: {
					type: 'card',
				},
				style: {
					padding: 25,
					'@media (max-width: 600px)': {
						padding: '5%',
					},
				},
			},
			{
				props: {
					type: 'section',
				},
				style: {
					paddingTop: 40,
					paddingBottom: 40,
					paddingLeft: 30,
					paddingRight: 30,
					'@media (max-width: 600px)': {
						padding: '5%',
					},
				},
			},
			{
				props: {
					hover: 'light',
				},
				style: {
					'&:hover': {
						boxShadow: '0px 10px 20px -10px #0005',
					},
				},
			},

		],
		defaultProps: {
			hover: 'light',
			type: 'card',
			variant: 'outlinedElevation',
		},
	},
	MuiPopover: {
		defaultProps: {
			elevation: 26,
		},
	},
	MuiMenuItem: {
		styleOverrides: {
			root: {
				color: getPalette(mode)?.text.primary,
				borderRadius: '3px',
				'&.Mui-selected': {
					color: getPalette(mode)?.primary.contrastText,
					backgroundColor: getPalette(mode)?.primary.light,
					'&>.MuiListItemIcon-root': {
						color: getPalette(mode)?.primary.contrastText,
					},
					'&:hover': {
						backgroundColor: getPalette(mode)?.primary[mode === 'light' ? 400 : 300],
						color: getPalette(mode)?.primary.contrastText,
						'&>.MuiListItemIcon-root': {
							color: getPalette(mode)?.primary.contrastText,
						},
					},
				},
				'&:hover': {
					backgroundColor: alpha(getPalette(mode)?.primary.light, 0.2),

					...(mode === 'light' && {
						color: getPalette(mode)?.primary[400],
						'&>.MuiListItemIcon-root': {
							color: getPalette(mode)?.primary.main,
						},
					}),
					...(mode === 'dark' && {
						color: getPalette(mode)?.primary.main,
					}),
				},
			},
		},
	},

	MuiOutlinedInput: {
		styleOverrides: {
			root: ({ ownerState }) => ({
				...(mode === 'light' && {
					'&:hover': {
						backgroundColor: '#eee8',
					},
					'& fieldset': {
						borderColor: '#FFD600', // Default border color
					},
					'&:hover fieldset': {
						borderColor: '#FF9800', // Hover border color
					},
					'&.Mui-focused fieldset': {
						borderColor: '#42FF00', // Focused border color
					},
					'&.Mui-disabled fieldset': {
						borderColor: '#BDBDBD', // Disabled border color
					}
				}),
				...(mode === 'dark' && {
					'&:hover': {
						backgroundColor: '#eee1',
					},
					'& fieldset': {
						borderColor: '#FFD600', // Default border color
					},
					'&:hover fieldset': {
						borderColor: '#FF9800', // Hover border color
					},
					'&.Mui-focused fieldset': {
						borderColor: '#42FF00', // Focused border color
					},
					'&.Mui-disabled fieldset': {
						borderColor: '#BDBDBD', // Disabled border color
					}
				}),

				/* ...(ownerState.color === 'primary' && {
					'&.MuiOutlinedInput-notchedOutline': {
						borderColor: getPalette(mode)?.secondary.light,
					},
					'&.Mui-focused .MuiOutlinedInput-notchedOutline': {
						borderColor: getPalette(mode)?.primary[400],
					},
					'&:hover&.Mui-focused .MuiOutlinedInput-notchedOutline': {
						borderColor: getPalette(mode)?.primary[400],
					},
					'&:hover .MuiOutlinedInput-notchedOutline': {
						borderColor: getPalette(mode)?.primary[400],
					},
				}), */

				'&:not(.Mui-error).Mui-focused .MuiOutlinedInput-notchedOutline': {
					borderColor: getPalette(mode)?.[ownerState?.color]?.[400] || '#000',
				},
				'&:not(.Mui-error):hover .MuiOutlinedInput-notchedOutline': {
					borderColor: getPalette(mode)?.[ownerState?.color]?.[400] || '#000',
				},
			}),
		},
	},
	MuiInputBase: {
		styleOverrides: {
			root: {
				'&.Mui-disabled, &.Mui-readOnly': {
					pointerEvents: 'none',
				},
				color: getPalette(mode)?.text.primary,
				background: getPalette(mode)?.background.paper,
				fontSize: '16px',				
			},
		},
	},
	MuiTableHead: {
		styleOverrides: {
			root: {
				backgroundColor: getPalette(mode)?.background.paper,
				
				'& .MuiTableCell-head': {
					...typography?.h5,
					textTransform: 'uppercase',
					color: getPalette(mode)?.text.headers,
					borderTop: `1px solid ${getPalette(mode)?.border}`,
					borderBottom: `1px solid ${getPalette(mode)?.border}`,
				},
			},
		},
	},
	MuiTableRow: {
		styleOverrides: {
			root: {
				'&.MuiTableRow-hover:hover': {
					backgroundColor: alpha(getPalette(mode)?.background.default, 0.4),
				},
			},
		},
	},
	MuiRadio: {
		styleOverrides: {
			root: {
				'& .MuiSvgIcon-root': {
					fontSize: 35,
				},
			},
		},
	},
	MuiLink: {
		styleOverrides: {
			root: {
				color: getPalette(mode)?.primary[300],
			},
		},
	},

	MuiAlert: {
		styleOverrides: {
			outlined: {
				backgroundColor: getPalette(mode)?.background.default,
			},
			filled: {
				border: 0,
				backgroundColor: getPalette(mode)?.background.default,
			},
			standard: {
				border: 0,
			},
			filledSuccess: {
				backgroundColor: getPalette(mode)?.background.default,
			},
		},
	},
	MuiMobileStepper: {
		styleOverrides: {
			root: {
				background: getPalette(mode)?.background.paper,
			},
		},
	},
});

export default getComponentStyleOverride;
