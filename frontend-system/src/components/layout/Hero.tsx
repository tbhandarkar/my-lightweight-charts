import { Bot, Cpu, Layers3 } from 'lucide-react';

import { ChartToolbar } from '../chart/ChartToolbar';
import { ChartTheme } from '../../types/chart-system';

interface HeroProps {
	readonly theme: ChartTheme;
	readonly showVolume: boolean;
	readonly showWatermark: boolean;
	readonly onThemeChange: (themeId: ChartTheme['id']) => void;
	readonly onShowVolumeChange: (value: boolean) => void;
	readonly onShowWatermarkChange: (value: boolean) => void;
}

export function Hero(props: HeroProps): JSX.Element {
	return (
		<header className="mb-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
			<div>
				<div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-4 py-2 text-sm text-violet-100">
					<Bot size={16} />
					Claude Code + Cursor AI compatible implementation
				</div>
				<h1 className="max-w-4xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl">
					Production chart system with typed adapters, plugin runtime, and React UX.
				</h1>
				<p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
					A deterministic frontend reference that turns the architecture recommendations into an executable Vite, React, and Tailwind system for a Lightweight Charts derivative.
				</p>
				<div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
					<span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1"><Cpu size={14} /> Canvas boundary</span>
					<span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1"><Layers3 size={14} /> Plugin host</span>
					<span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">React lifecycle safe</span>
				</div>
			</div>
			<ChartToolbar {...props} />
		</header>
	);
}
