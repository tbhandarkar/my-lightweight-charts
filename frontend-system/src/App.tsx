import { useMemo, useState } from 'react';

import { ChartCanvas } from './components/chart/ChartCanvas';
import { AppShell } from './components/layout/AppShell';
import { Hero } from './components/layout/Hero';
import { MetricCard } from './components/panels/MetricCard';
import { SystemPanel } from './components/panels/SystemPanel';
import { deriveMetrics, marketSnapshot } from './data/sample-market';
import { auroraDarkTheme, paperLightTheme } from './system/themes';
import { ChartSystemOptions, ChartTheme } from './types/chart-system';

export function App(): JSX.Element {
	const [themeId, setThemeId] = useState<ChartTheme['id']>('aurora-dark');
	const [showVolume, setShowVolume] = useState(true);
	const [showWatermark, setShowWatermark] = useState(true);
	const theme = themeId === 'aurora-dark' ? auroraDarkTheme : paperLightTheme;
	const metrics = useMemo(() => deriveMetrics(marketSnapshot), []);
	const chartOptions = useMemo<ChartSystemOptions>(() => ({
		theme,
		symbol: marketSnapshot.symbol,
		showVolume,
		showWatermark,
	}), [theme, showVolume, showWatermark]);

	return (
		<AppShell>
			<Hero
				theme={theme}
				showVolume={showVolume}
				showWatermark={showWatermark}
				onThemeChange={setThemeId}
				onShowVolumeChange={setShowVolume}
				onShowWatermarkChange={setShowWatermark}
			/>
			<section className="mb-6 grid gap-4 md:grid-cols-3">
				{metrics.map(metric => <MetricCard key={metric.label} metric={metric} />)}
			</section>
			<section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
				<ChartCanvas snapshot={marketSnapshot} options={chartOptions} />
				<SystemPanel />
			</section>
		</AppShell>
	);
}
