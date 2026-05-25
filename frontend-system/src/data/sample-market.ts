import { Time } from 'lightweight-charts';

import { DerivedMetric, MarketBar, MarketSnapshot } from '../types/chart-system';

const start = Date.UTC(2025, 0, 2) / 1000;

function createBar(index: number, previousClose: number): MarketBar {
	const phase = index / 4;
	const drift = Math.sin(phase) * 3.4 + Math.cos(index / 8) * 2.1 + index * 0.18;
	const open = previousClose + Math.sin(index / 3) * 1.6;
	const close = open + drift / 3 + Math.sin(index / 2) * 1.2;
	const high = Math.max(open, close) + 2.2 + Math.abs(Math.cos(index)) * 1.7;
	const low = Math.min(open, close) - 2.1 - Math.abs(Math.sin(index)) * 1.3;
	const volume = Math.round(1_200_000 + Math.abs(drift) * 170_000 + (index % 9) * 42_000);

	return {
		time: (start + index * 86_400) as Time,
		open: Number(open.toFixed(2)),
		high: Number(high.toFixed(2)),
		low: Number(low.toFixed(2)),
		close: Number(close.toFixed(2)),
		volume,
	};
}

function generateBars(count: number): readonly MarketBar[] {
	const bars: MarketBar[] = [];
	let previousClose = 184.5;
	for (let index = 0; index < count; index++) {
		const bar = createBar(index, previousClose);
		bars.push(bar);
		previousClose = bar.close;
	}
	return bars;
}

export const marketSnapshot: MarketSnapshot = {
	symbol: 'AURX',
	name: 'Aurora Index Synthetic',
	venue: 'Cursor Exchange',
	currency: 'USD',
	regime: 'risk-on',
	bars: generateBars(96),
};

export function deriveMetrics(snapshot: MarketSnapshot): readonly DerivedMetric[] {
	const first = snapshot.bars[0];
	const last = snapshot.bars[snapshot.bars.length - 1];

	if (first === undefined || last === undefined) {
		return [];
	}

	const change = last.close - first.open;
	const changePercent = change / first.open * 100;
	const range = snapshot.bars.reduce(
		(accumulator, bar) => ({
			high: Math.max(accumulator.high, bar.high),
			low: Math.min(accumulator.low, bar.low),
		}),
		{ high: Number.NEGATIVE_INFINITY, low: Number.POSITIVE_INFINITY }
	);
	const averageVolume = snapshot.bars.reduce((sum, bar) => sum + bar.volume, 0) / snapshot.bars.length;

	return [
		{
			label: 'Last price',
			value: `$${last.close.toFixed(2)}`,
			delta: `${change >= 0 ? '+' : ''}${changePercent.toFixed(2)}%`,
			tone: change >= 0 ? 'positive' : 'negative',
		},
		{
			label: 'Session range',
			value: `$${range.low.toFixed(2)} - $${range.high.toFixed(2)}`,
			delta: `${(range.high - range.low).toFixed(2)} pts`,
			tone: 'neutral',
		},
		{
			label: 'Avg volume',
			value: `${(averageVolume / 1_000_000).toFixed(2)}M`,
			delta: snapshot.regime,
			tone: snapshot.regime === 'risk-on' ? 'positive' : snapshot.regime === 'risk-off' ? 'negative' : 'neutral',
		},
	];
}
