export const toKebab = (key: string) => key.replace(/([A-Z])/g, '-$1').toLowerCase();

export const themeState = $state({
	background: '#0F172A',
	surface: '#1E293B',
	primary: '#4F46E5',
	secondary: '#10B981',
	border: '#334155',
	textPrimary: '#F8FAFC',
	textMuted: '#94A3B8'
});

export type ThemeKeys = keyof typeof themeState;
