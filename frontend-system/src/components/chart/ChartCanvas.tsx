import { useMemo, useRef } from 'react';

import { useChartSystem } from '../../hooks/use-chart-system';
import { sessionWatermarkPlugin } from '../../system/plugins';
import { ChartPlugin, ChartSystemOptions, MarketSnapshot } from '../../types/chart-system';

interface ChartCanvasProps {
	readonly snapshot: MarketSnapshot;
	readonly options: ChartSystemOptions;
}

export function ChartCanvas({ snapshot, options }: ChartCanvasProps): JSX.Element {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const plugins = useMemo<readonly ChartPlugin[]>(() => options.showWatermark ? [sessionWatermarkPlugin] : [], [options.showWatermark]);
	useChartSystem(containerRef, snapshot, options, plugins);

	return (
		<section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 shadow-2xl shadow-violet-950/20 backdrop-blur">
			<div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-violet-500/10 to-transparent" />
			<header className="relative z-10 flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<p className="text-xs font-semibold uppercase tracking-[0.34em] text-violet-300">Live architecture console</p>
					<h2 className="mt-2 text-2xl font-semibold text-white">{snapshot.symbol} / {snapshot.currency}</h2>
					<p className="text-sm text-slate-400">{snapshot.name} on {snapshot.venue}</p>
				</div>
				<div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-200">
					{snapshot.regime.replace('-', ' ').toUpperCase()}
				</div>
			</header>
			<div ref={containerRef} className="h-[520px] w-full" aria-label="Financial chart canvas" />
		</section>
	);
}
