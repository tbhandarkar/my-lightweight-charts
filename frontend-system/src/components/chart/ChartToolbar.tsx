import { Moon, Sun, Volume2, Waves } from 'lucide-react';

import { ChartTheme } from '../../types/chart-system';

interface ChartToolbarProps {
	readonly theme: ChartTheme;
	readonly showVolume: boolean;
	readonly showWatermark: boolean;
	readonly onThemeChange: (themeId: ChartTheme['id']) => void;
	readonly onShowVolumeChange: (value: boolean) => void;
	readonly onShowWatermarkChange: (value: boolean) => void;
}

export function ChartToolbar(props: ChartToolbarProps): JSX.Element {
	return (
		<div className="flex flex-wrap items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.06] p-2 shadow-lg shadow-slate-950/20 backdrop-blur">
			<button
				type="button"
				onClick={() => props.onThemeChange(props.theme.id === 'aurora-dark' ? 'paper-light' : 'aurora-dark')}
				className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-violet-100"
			>
				{props.theme.id === 'aurora-dark' ? <Sun size={16} /> : <Moon size={16} />}
				Theme
			</button>
			<button
				type="button"
				onClick={() => props.onShowVolumeChange(!props.showVolume)}
				className="inline-flex items-center gap-2 rounded-2xl border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-violet-300/50 hover:bg-white/10"
			>
				<Volume2 size={16} />
				{props.showVolume ? 'Hide volume' : 'Show volume'}
			</button>
			<button
				type="button"
				onClick={() => props.onShowWatermarkChange(!props.showWatermark)}
				className="inline-flex items-center gap-2 rounded-2xl border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-violet-300/50 hover:bg-white/10"
			>
				<Waves size={16} />
				{props.showWatermark ? 'Plugin on' : 'Plugin off'}
			</button>
		</div>
	);
}
