import palette from '@/utils/theme/palette';

const COLORS = {
	1: [palette()?.cuaternary.main, palette()?.secondary.main, palette()?.secondary.secondary],
	2: [palette()?.secondary.main, palette()?.cuaternary.main, palette()?.tertiary.main],
	3: [palette()?.error.main, palette()?.tertiary.main, palette()?.tertiary.main],
	4: [palette()?.tertiary.main, palette()?.secondary.main, palette()?.tertiary.main],
	5: [palette()?.success.main, palette()?.cuaternary.main, palette()?.cuaternary.main],
	6: [palette()?.warning.light, palette()?.warning.light, palette()?.warning.light],
	7: [palette()?.tertiary.main, palette()?.secondary.main, palette()?.cuaternary.main,palette()?.success.main,
		palette()?.error.main, palette()?.error.light, palette()?.success.light
		],
	8: [palette()?.error.main, palette()?.error.light, palette()?.success.light],
};

function getColors(type) {
	return COLORS[type] || COLORS['1'];
}
export default getColors;
